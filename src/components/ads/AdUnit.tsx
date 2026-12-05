'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ADS_ENABLED } from '@/lib/config/site';

interface AdUnitProps {
  type: '728x90' | '300x250';
  className?: string;
}

// How long to wait for the vendor loader to fill the slot before
// treating it as empty and hiding the whole unit (label + grey box).
// 10s is deliberately generous: slow fills must not be hidden.
const FILL_WAIT_MS = 10000;

// True once the vendor loader has put a visible creative element
// (anything other than our own <script> tags) inside the container.
function hasVisibleCreative(container: HTMLElement): boolean {
  return Array.from(container.children).some(
    (el) => el.tagName !== 'SCRIPT' && (el as HTMLElement).offsetHeight > 0,
  );
}

export default function AdUnit({ type, className = '' }: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear previous elements
    container.innerHTML = '';

    const is728 = type === '728x90';
    const key = is728 ? '5d57193dedfceb7084b06a3655956d7d' : 'c3f8caa480897cdb3d54925a13f9ae03';
    const width = is728 ? 728 : 300;
    const height = is728 ? 90 : 250;

    // Set configuration script
    const confScript = document.createElement('script');
    confScript.type = 'text/javascript';
    confScript.text = `
      atOptions = {
        'key' : '${key}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    `;

    // Set invocation script — new loader supplied by the site owner
    // (2026-12-05): bauval.org/22 replaces highrevenueformat.com/invoke.js.
    // Same keys, same sizes, same atOptions config.
    const invokeScript = document.createElement('script');
    invokeScript.type = 'text/javascript';
    invokeScript.setAttribute('data-cfasync', 'false');
    invokeScript.src = `https://bauval.org/22/${key}`;

    container.appendChild(confScript);
    container.appendChild(invokeScript);

    // Auto-hide empty slots (2026-12-05): fill from the vendor is
    // intermittent — when nothing arrives, a blank grey box plus an
    // "Advertisement" label sits on the page. Watch for the loader
    // filling the slot; if nothing visible arrives within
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
  }, [type]);

  const is728 = type === '728x90';
  const width = is728 ? 728 : 300;
  const height = is728 ? 90 : 250;

  if (!ADS_ENABLED || hidden) return null;

  return (
    <div className={`w-full flex flex-col items-center justify-center my-6 ${className}`}>
      <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 mb-1">
        Advertisement
      </span>
      <div className="w-full max-w-full overflow-x-auto flex justify-center py-2 px-1">
        <div
          className="flex justify-center items-center rounded-lg bg-slate-50 border border-slate-200/80 p-1.5 shadow-sm max-w-full overflow-hidden"
          style={{ minWidth: is728 ? '320px' : '300px', minHeight: `${height + 12}px` }}
        >
          <div
            ref={containerRef}
            style={{ width: `${width}px`, minHeight: `${height}px` }}
            className="flex justify-center items-center overflow-hidden max-w-full"
          />
        </div>
      </div>
    </div>
  );
}
