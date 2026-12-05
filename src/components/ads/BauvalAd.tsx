'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ADS_ENABLED } from '@/lib/config/site';

// Bauval native banner unit supplied by the site owner (placement id
// f3210bedf8dc9639401782dd2fc56628). The vendor script is injected
// client-side after the container div is in the DOM, matching the
// snippet's original script-then-container ordering.
const SCRIPT_SRC = 'https://bauval.org/21/f3210bedf8dc9639401782dd2fc56628';
const CONTAINER_ID = 'container-f3210bedf8dc9639401782dd2fc56628';

// How long to wait for the vendor script to fill the container before
// treating it as empty and hiding the whole unit (label + box).
// 10s is deliberately generous: slow fills must not be hidden.
const FILL_WAIT_MS = 10000;

// True once the vendor script has put a visible creative element
// inside the container.
function hasVisibleCreative(container: HTMLElement): boolean {
  return Array.from(container.children).some(
    (el) => (el as HTMLElement).offsetHeight > 0,
  );
}

export default function BauvalAd() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.src = SCRIPT_SRC;
      wrapper.appendChild(script);
    }

    // Auto-hide empty slots (2026-12-05): fill from the vendor is
    // intermittent — when nothing arrives, an empty box plus an
    // "Advertisement" label sits on the page. Watch for the script
    // filling the container; if nothing visible arrives within
    // FILL_WAIT_MS, hide the whole unit instead.
    const observer = new MutationObserver(() => {
      if (hasVisibleCreative(container)) {
        observer.disconnect();
        window.clearTimeout(timer);
      }
    });
    observer.observe(container, { childList: true, subtree: true });

    const timer = window.setTimeout(() => {
      observer.disconnect();
      if (!hasVisibleCreative(container)) setHidden(true);
    }, FILL_WAIT_MS);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  if (!ADS_ENABLED || hidden) return null;

  return (
    <div ref={wrapperRef} className="w-full flex flex-col items-center justify-center my-6">
      <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 mb-1">
        Advertisement
      </span>
      <div ref={containerRef} id={CONTAINER_ID} className="w-full flex justify-center" />
    </div>
  );
}
