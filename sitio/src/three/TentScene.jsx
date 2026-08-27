import React from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import {
  frameSegments, fabricTriangles, fabricUVs, rectangle, dimensionSegments,
  deckSquares, RIDGE,
} from './tentGeometry.js';
import { PISOS } from '../data/site.js';

/* The tent, built as geometry rather than imported as a model.

   This is the plan-drawing motif in three dimensions, and it is deliberately not
   a mesh someone downloaded: the structure comes from the same two numbers the
   catalogue and the configurator use, so what the visitor rotates is the actual
   bay spacing and eave height of the tent they would be quoted. The arithmetic
   lives in tentGeometry.js and is covered by scripts/check-geometry.mjs.

   The register stays technical: aluminium members as lines, fabric as a
   translucent surface, a dashed safety perimeter, metric dimension labels. No
   reflections, no bloom, no studio product-shot lighting — an assembly drawing
   that happens to be solid. */

const LINE = '#6E7169';
const STRONG = '#22241F';
const CORAL = '#EA6852';  // sanctioned here only: --border-technical, the plan line

const toGeometry = (flat) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(flat, 3));
  return g;
};

function Frame({ width, depth }) {
  const geo = React.useMemo(() => toGeometry(frameSegments(width, depth)), [width, depth]);
  React.useEffect(() => () => geo.dispose(), [geo]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={STRONG} transparent opacity={0.9} />
    </lineSegments>
  );
}

/* One tile of the membrane covers this much of the real structure. */
const TILE_METRES = 1.6;

/**
 * Loads a texture and tiles it in METRES of world space, so a material keeps its
 * real-world grain whatever the tent is scaled to.
 *
 * Mirrored wrapping throughout: none of these samples is seamless, and on
 * low-contrast surfaces mirroring hides the join where an ordinary repeat would
 * draw a hard grid line at every tile edge.
 */
function useWorldTexture(url, tileMetres, { srgb = true } = {}) {
  const [tex, setTex] = React.useState(null);
  React.useEffect(() => {
    let dead = false;
    const loaded = new THREE.TextureLoader().load(url, (t) => {
      if (dead) { t.dispose(); return; }
      t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
      t.repeat.set(1 / tileMetres, 1 / tileMetres);
      t.anisotropy = 4;
      /* Colour maps are sRGB; normal maps carry vectors, not colour, and must
         stay linear or the lighting bends. */
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      setTex(t);
    });
    return () => { dead = true; loaded.dispose(); };
  }, [url, tileMetres, srgb]);
  return tex;
}

/** The ground the structure stands on: industrial slab, the surface half these
    jobs are actually rigged on, and the reason the anchoring section exists. */
function Ground({ width, depth, textura, escala }) {
  const map = useWorldTexture(textura, escala);
  const size = Math.max(width, depth) * 3.4;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]} receiveShadow>
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial map={map} color="#E9E9E7" roughness={1} metalness={0} />
    </mesh>
  );
}

function Fabric({ width, depth }) {
  const geo = React.useMemo(() => {
    const g = toGeometry(fabricTriangles(width, depth));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(fabricUVs(width, depth), 2));
    g.computeVertexNormals();
    return g;
  }, [width, depth]);
  React.useEffect(() => () => geo.dispose(), [geo]);

  /* The weave is a material sample, not a photograph of anything: it says what
     the lona feels like without asserting a fact about a job. The relief map is
     derived from that sample by scripts/build-normalmap.mjs — computed from real
     gradients rather than generated, which is what makes the weld seams catch
     light like tensioned membrane instead of sitting flat. */
  const map = useWorldTexture('/assets/texture/lona.webp', TILE_METRES);
  const normalMap = useWorldTexture('/assets/texture/lona-normal.webp', TILE_METRES, { srgb: false });

  return (
    <mesh geometry={geo}>
      {/* Lona: matte and slightly translucent, so the frame stays readable through it. */}
      <meshStandardMaterial
        map={map}
        normalMap={normalMap}
        normalScale={normalMap ? new THREE.Vector2(0.6, 0.6) : undefined}
        color="#F4F4F2" roughness={0.96} metalness={0}
        transparent opacity={0.66} side={THREE.DoubleSide} depthWrite={false}
      />
    </mesh>
  );
}

function Ring({ width, depth, inset, color, dashed, y }) {
  const ref = React.useRef();
  const geo = React.useMemo(
    () => new THREE.BufferGeometry().setFromPoints(
      rectangle(width, depth, inset).map(([x, , z]) => new THREE.Vector3(x, 0, z))
    ),
    [width, depth, inset]
  );
  React.useEffect(() => {
    if (dashed && ref.current) ref.current.computeLineDistances();
    return () => geo.dispose();
  }, [geo, dashed]);
  return (
    <line ref={ref} geometry={geo} position={[0, y, 0]}>
      {dashed
        ? <lineDashedMaterial attach="material" color={color} dashSize={0.5} gapSize={0.4} transparent opacity={0.85} />
        : <lineBasicMaterial attach="material" color={color} transparent opacity={0.9} />}
    </line>
  );
}

const LABEL = {
  font: '500 11px Montserrat, sans-serif',
  letterSpacing: '.12em',
  color: '#22241F',
  background: 'rgba(255,255,255,.92)',
  padding: '3px 7px',
  borderRadius: '2px',
  whiteSpace: 'nowrap',
  fontVariantNumeric: 'tabular-nums',
  pointerEvents: 'none',
  userSelect: 'none',
};

const OFFSET = 2.4;

function Dimensions({ width, depth, showHeight = true }) {
  const hw = width / 2;
  const hd = depth / 2;
  const geo = React.useMemo(
    () => toGeometry(dimensionSegments(width, depth, OFFSET)),
    [width, depth]
  );
  React.useEffect(() => () => geo.dispose(), [geo]);
  return (
    <group>
      {/* Witness lines, dimension lines and 45° ticks — the annotation itself. */}
      <lineSegments geometry={geo} position={[0, 0.02, 0]}>
        <lineBasicMaterial color={LINE} transparent opacity={0.85} />
      </lineSegments>
      {/* Labels sit ON the dimension line, breaking it, as a drawing would. */}
      <Html position={[0, 0.05, hd + OFFSET]} center distanceFactor={26} zIndexRange={[5, 0]}>
        <div style={LABEL}>{width} m</div>
      </Html>
      <Html position={[hw + OFFSET, 0.05, 0]} center distanceFactor={26} zIndexRange={[5, 0]}>
        <div style={LABEL}>{depth} m</div>
      </Html>
      {showHeight && (
        <Html position={[-hw - 0.6, RIDGE + 0.4, 0]} center distanceFactor={26} zIndexRange={[5, 0]}>
          <div style={LABEL}>{String(RIDGE).replace('.', ',')} m al cumbrero</div>
        </Html>
      )}
    </group>
  );
}

/** The dance floor: damero deck, footprint, dimensions. No frame, no fabric. */
function Deck({ width, depth }) {
  const { light, dark } = React.useMemo(() => deckSquares(width, depth, 1), [width, depth]);
  const geoLight = React.useMemo(() => toGeometry(light), [light]);
  const geoDark = React.useMemo(() => toGeometry(dark), [dark]);
  React.useEffect(() => () => { geoLight.dispose(); geoDark.dispose(); }, [geoLight, geoDark]);
  return (
    <group position={[0, 0.03, 0]}>
      <mesh geometry={geoLight}>
        <meshStandardMaterial color="#F2F2F0" roughness={0.7} metalness={0} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={geoDark}>
        <meshStandardMaterial color="#2A2C27" roughness={0.6} metalness={0} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Tent({ width, depth, spin, animate, tipo = 'carpa' }) {
  const group = React.useRef();
  const enter = React.useRef(animate ? 0 : 1);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;

    /* Entrance: the structure settles onto the ground rather than popping in.
       Exponential ease so it decelerates into place — a 500ms-ish arrival that
       is over before it can feel like a loading state. */
    if (enter.current < 1) {
      enter.current = Math.min(1, enter.current + dt * 2.2);
      const e = 1 - Math.pow(1 - enter.current, 3);
      g.position.y = (1 - e) * -1.6;
      g.scale.setScalar(0.94 + e * 0.06);
    }

    if (spin) g.rotation.y += dt * 0.09;
  });

  const esPiso = tipo === 'piso';
  return (
    <group ref={group}>
      {esPiso ? (
        <Deck width={width} depth={depth} />
      ) : (
        <>
          <Fabric width={width} depth={depth} />
          <Frame width={width} depth={depth} />
          {/* Only a structure needs a clear perimeter; a deck sits flush. */}
          <Ring width={width} depth={depth} inset={1.5} color={LINE} dashed y={0.01} />
        </>
      )}
      <Ring width={width} depth={depth} inset={0} color={CORAL} y={0.02} />
      <Dimensions width={width} depth={depth} showHeight={!esPiso} />
    </group>
  );
}

/** Frames the tent whatever its span, so a 6 m pavilion and a 30 m hall both fill
    the panel instead of one filling it and the other floating in the middle. */
function Rig({ width }) {
  const { camera } = useThree();
  React.useEffect(() => {
    const d = Math.max(width, 14);
    camera.position.set(d * 0.95, d * 0.52, d * 1.05);
    camera.lookAt(0, 1, 0);
    camera.updateProjectionMatrix();
  }, [width, camera]);
  return null;
}

/**
 * Asegura que el canvas mida su contenedor.
 *
 * react-three-fiber arranca el canvas en los 300×150 por defecto de HTML y lo
 * ajusta cuando su ResizeObserver reporta el tamaño real. Cuando ese observer
 * llega tarde o no llega —contenedores montados ocultos, pestañas de fondo,
 * paneles que no componen— el canvas se queda en 300×150 y la escena se dibuja
 * en un sello de correo dentro de un panel de 440 px.
 *
 * Va FUERA del <Canvas> a propósito. Adentro sería un componente de la escena, y
 * los componentes de la escena sólo montan después del primer render de R3F, que
 * a su vez necesita requestAnimationFrame: justo lo que falta cuando el problema
 * aparece. Desde afuera es un efecto de React normal y se ejecuta siempre.
 */
function useAsegurarTamano() {
  React.useEffect(() => {
    const t = setTimeout(() => window.dispatchEvent(new Event('resize')), 80);
    return () => clearTimeout(t);
  }, []);
}

export function TentScene({ width = 20, depth = 10, height = 460, interactive = true, tipo = 'carpa', piso = PISOS[2] }) {
  /* Auto-rotation is motion for its own sake, so it is the first thing to go when
     the visitor has asked for less of it — and it stops for good once they take
     hold of the model themselves. Dragging always works. */
  useAsegurarTamano();

  const [spin, setSpin] = React.useState(true);
  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSpin(!mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <div
      style={{ height, width: '100%', cursor: interactive ? 'grab' : 'default', touchAction: 'pan-y' }}
      role="img"
      aria-label={`Modelo tridimensional de una carpa estructural de ${width} por ${depth} metros, con su área de seguridad perimetral de 1,5 metros`}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ fov: 34, near: 0.1, far: 400 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Rig width={width} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[18, 26, 12]} intensity={1.1} />
        <directionalLight position={[-14, 10, -10]} intensity={0.35} />
        {/* Outside the rotating group on purpose: the slab is the site, not part
            of the structure, so its joints must stay put while the tent turns. */}
        <Ground width={width} depth={depth} textura={piso.textura} escala={piso.escala} />
        {/* A soft occlusion patch under the footprint. Without it the tent floats
            over the panel; with it the structure sits on ground, which is the
            whole difference between a diagram and a thing that was erected. */}
        <ContactShadows
          position={[0, 0.008, 0]}
          scale={Math.max(width, depth) * 2.1}
          opacity={0.32}
          color="#22241F"
        />
        <Tent width={width} depth={depth} spin={spin} animate={spin} tipo={tipo} />
        {interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI * 0.16}
            maxPolarAngle={Math.PI * 0.48}
            onStart={() => setSpin(false)}
          />
        )}
      </Canvas>
    </div>
  );
}
