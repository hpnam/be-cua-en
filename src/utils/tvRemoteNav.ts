import { useEffect } from 'react';

interface TvRemoteNavOptions {
  enabled: boolean;
  onBack?: () => void;
  /** Changing this key triggers autofocus on the first preferred element in main */
  focusResetKey?: string | number;
}

const FOCUSABLE_SELECTOR = [
  'button:not([disabled]):not([tabindex="-1"])',
  'a[href]:not([tabindex="-1"])',
  'input:not([disabled]):not([type="hidden"]):not([tabindex="-1"])',
  '[data-tv-focus="true"]:not([tabindex="-1"])',
].join(', ');

function isVisible(el: HTMLElement): boolean {
  if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 2 && rect.height > 2;
}

function getFocusableElements(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(isVisible);
}

/**
 * Finds the best spatial neighbor in the given arrow direction,
 * mimicking Android TV / Leanback D-pad navigation.
 */
function findNextSpatialTarget(
  current: HTMLElement,
  direction: 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight',
  candidates: HTMLElement[]
): HTMLElement | null {
  const from = current.getBoundingClientRect();
  const fromCx = from.left + from.width / 2;
  const fromCy = from.top + from.height / 2;

  let best: HTMLElement | null = null;
  let bestScore = Number.POSITIVE_INFINITY;

  for (const el of candidates) {
    if (el === current) continue;
    const to = el.getBoundingClientRect();
    const toCx = to.left + to.width / 2;
    const toCy = to.top + to.height / 2;

    const dx = toCx - fromCx;
    const dy = toCy - fromCy;

    let primary = 0;
    let secondary = 0;
    let overlaps = false;

    if (direction === 'ArrowRight') {
      if (dx <= 6) continue;
      primary = Math.max(0, to.left - from.right);
      if (to.left < from.right) primary = dx * 0.6;
      overlaps = to.bottom > from.top + 4 && to.top < from.bottom - 4;
      secondary = Math.abs(dy);
    } else if (direction === 'ArrowLeft') {
      if (dx >= -6) continue;
      primary = Math.max(0, from.left - to.right);
      if (to.right > from.left) primary = -dx * 0.6;
      overlaps = to.bottom > from.top + 4 && to.top < from.bottom - 4;
      secondary = Math.abs(dy);
    } else if (direction === 'ArrowDown') {
      if (dy <= 6) continue;
      primary = Math.max(0, to.top - from.bottom);
      if (to.top < from.bottom) primary = dy * 0.6;
      overlaps = to.right > from.left + 4 && to.left < from.right - 4;
      secondary = Math.abs(dx);
    } else {
      if (dy >= -6) continue;
      primary = Math.max(0, from.top - to.bottom);
      if (to.bottom > from.top) primary = -dy * 0.6;
      overlaps = to.right > from.left + 4 && to.left < from.right - 4;
      secondary = Math.abs(dx);
    }

    // Strongly prefer items aligned along the travel lane (overlapping projection)
    const score = overlaps
      ? primary + secondary * 0.45
      : primary * 1.6 + secondary * 2.4 + 40;

    if (score < bestScore) {
      bestScore = score;
      best = el;
    }
  }

  return best;
}

export function useTvRemoteNavigation({ enabled, onBack, focusResetKey }: TvRemoteNavOptions) {
  // Auto-focus first preferred interactive target on route/question change
  useEffect(() => {
    if (!enabled) return;
    const raf = window.requestAnimationFrame(() => {
      const scope = document.querySelector<HTMLElement>('[data-tv-scope="true"]') || document.body;
      const preferred =
        scope.querySelector<HTMLElement>('main [data-tv-autofocus="true"]:not([disabled])') ||
        scope.querySelector<HTMLElement>('main button:not([disabled]):not([tabindex="-1"])');
      if (preferred && isVisible(preferred)) {
        preferred.focus({ preventScroll: true });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [enabled, focusResetKey]);

  // Global D-pad arrow & Back key handler
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      const isTextInput =
        activeEl instanceof HTMLInputElement &&
        activeEl.type !== 'button' &&
        activeEl.type !== 'checkbox';

      // Remote Back / Return support
      if ((e.key === 'Escape' || e.key === 'Backspace' || e.key === 'GoBack' || e.key === 'BrowserBack') && !isTextInput) {
        if (onBack) {
          e.preventDefault();
          onBack();
        }
        return;
      }

      if (
        e.key !== 'ArrowUp' &&
        e.key !== 'ArrowDown' &&
        e.key !== 'ArrowLeft' &&
        e.key !== 'ArrowRight'
      ) {
        return;
      }

      if (isTextInput && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      const scope = document.querySelector<HTMLElement>('[data-tv-modal="true"]') || document.body;
      const candidates = getFocusableElements(scope);
      if (candidates.length === 0) return;

      e.preventDefault();

      if (!activeEl || activeEl === document.body || !candidates.includes(activeEl)) {
        const first =
          scope.querySelector<HTMLElement>('main [data-tv-autofocus="true"]:not([disabled])') ||
          candidates[0];
        first.focus({ preventScroll: true });
        return;
      }

      const next = findNextSpatialTarget(activeEl, e.key, candidates);
      if (next) {
        next.focus({ preventScroll: true });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onBack]);
}
