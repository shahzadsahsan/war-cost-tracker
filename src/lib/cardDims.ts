'use client';

// Single source of truth for card canvas dimensions.
// Card styles in Card.tsx and scale math in page.tsx/CardPageClient.tsx
// all read from here. Changing mobile/desktop dims flows through
// everything.

import { useState, useEffect } from 'react';

export const CARD_W_DESKTOP = 400;
export const CARD_H_DESKTOP = 520;

// Match desktop HEIGHT (520) to preserve internal content layout —
// cards are designed for 520px vertical and stretching them creates
// empty middle gaps. Keep width smaller (360) so the scale math
// resolves > 1.0 on most phones, which makes text larger without
// breaking content flow.
export const CARD_W_MOBILE = 360;
export const CARD_H_MOBILE = 520;

export const MOBILE_BREAKPOINT = 640;

export interface CardDims {
  w: number;
  h: number;
  isMobile: boolean;
}

export function useCardDims(): CardDims {
  // SSR-safe initial value (desktop). Hydration updates on mount.
  const [dims, setDims] = useState<CardDims>({
    w: CARD_W_DESKTOP,
    h: CARD_H_DESKTOP,
    isMobile: false,
  });

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth < MOBILE_BREAKPOINT;
      setDims({
        w: mobile ? CARD_W_MOBILE : CARD_W_DESKTOP,
        h: mobile ? CARD_H_MOBILE : CARD_H_DESKTOP,
        isMobile: mobile,
      });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return dims;
}
