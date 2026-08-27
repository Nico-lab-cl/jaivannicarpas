import React from 'react';
import {
  Ruler, Wind, CloudRain, HardHat, MapPin, CalendarCheck, CalendarX, FileText,
  Anchor, LayoutGrid, Truck, Users, ShieldCheck, Phone, MessageCircle, TriangleAlert,
  Mail, Menu, X, Plus, Check, ChevronLeft, ChevronRight, Armchair, Tent,
} from 'lucide-react';

/* Jaivanni has no icon set of its own, so Lucide stands in — forced into the
   brand's register rather than used as shipped. Lucide's default rounded
   terminals would soften the plan-drawing language that the whole site is built
   on, so the 1.5px stroke with square caps and mitre joins is not cosmetic.

   The vocabulary is closed on purpose: measurement, weather, site and paperwork.
   Anything from the generic events set — champagne, confetti, balloons, sparkles
   — contradicts the technical positioning and is simply not importable here. */

const SET = {
  ruler: Ruler, wind: Wind, 'cloud-rain': CloudRain, 'hard-hat': HardHat,
  'map-pin': MapPin, 'calendar-check': CalendarCheck, 'calendar-x': CalendarX,
  'file-text': FileText, anchor: Anchor, 'layout-grid': LayoutGrid, truck: Truck,
  users: Users, 'shield-check': ShieldCheck, phone: Phone,
  'message-circle': MessageCircle, 'triangle-alert': TriangleAlert, mail: Mail,
  menu: Menu, x: X, plus: Plus, check: Check,
  'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  armchair: Armchair, tent: Tent,
};

export function Icon({ name, size = 24, color = 'currentColor', strokeWidth = 1.5, style, ...rest }) {
  const Glyph = SET[name];
  if (!Glyph) {
    if (import.meta.env.DEV) console.warn(`Icon: "${name}" is not in the approved vocabulary`);
    return null;
  }
  return (
    <Glyph
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', flex: 'none', ...style }}
      {...rest}
    />
  );
}
