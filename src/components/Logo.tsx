"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  className?: string;
  animate?: boolean;
};

export function Logo({ className = "", animate = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scope = gsap.context(() => {
      const orbit = el.querySelector("[data-logo-orbit]") as SVGGElement | null;
      const nodes = el.querySelector("[data-logo-nodes]") as SVGGElement | null;
      const cyan = el.querySelector("[data-logo-cyan]") as SVGGElement | null;
      if (orbit) gsap.to(orbit, { rotate: 360, duration: 55, ease: "none", transformOrigin: "50% 50%", repeat: -1 });
      if (cyan) gsap.to(cyan, { rotate: -360, duration: 90, ease: "none", transformOrigin: "50% 50%", repeat: -1 });
      if (nodes) gsap.fromTo(nodes, { scale: 1.05 }, { scale: 1.35, duration: 1.8, yoyo: true, repeat: -1, repeatDelay: 1.4, ease: "sine.inOut", transformOrigin: "50% 50%", stagger: { each: 0.2, yoyo: true, repeat: -1 } });
    }, el);
    return () => scope.revert();
  }, [animate]);

  return (
    <div ref={ref} className={`logo-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 744 970" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
        <defs>
          <linearGradient id="borde" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1626b5" />
            <stop offset="1" stopColor="#0a1d94" />
          </linearGradient>
          <linearGradient id="fondo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#12186d" />
            <stop offset="1" stopColor="#0a0f46" />
          </linearGradient>
          <linearGradient id="cian" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a7ebff" />
            <stop offset="1" stopColor="#26a7ff" />
          </linearGradient>
        </defs>
        <path d="M52 12 H692 Q724 12 724 48 V820 Q704 922 634 944 Q544 972 372 972 Q200 972 110 944 Q40 922 20 820 V48 Q20 12 52 12 Z" fill="url(#borde)" />
        <path d="M78 78 H666 V818 Q648 894 570 918 Q482 946 372 946 Q262 946 174 918 Q96 894 78 818 Z" fill="url(#fondo)" />
        <g data-logo-orbit fill="none" stroke="#df1727" strokeWidth="8" strokeLinecap="round">
          <ellipse cx="372" cy="436" rx="256" ry="220" />
          <ellipse cx="372" cy="436" rx="256" ry="220" transform="rotate(60 372 436)" />
        </g>
        <g data-logo-nodes fill="#ffffff" stroke="#0a0f46" strokeWidth="2.5">
          <circle cx="250" cy="250" r="20" />
          <circle cx="494" cy="250" r="20" />
          <circle cx="250" cy="622" r="20" />
          <circle cx="494" cy="622" r="20" />
        </g>
        <g data-logo-cyan fill="none" stroke="url(#cian)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M340 288 Q407 276 476 300 Q530 334 530 400 Q530 458 494 498 Q473 521 442 530 Q446 566 432 590 V640" />
          <path d="M292 390 H388" />
          <path d="M306 444 H424" />
          <path d="M330 498 H442" />
          <path d="M340 288 V356" />
          <path d="M404 296 V354" />
          <path d="M448 322 V388" />
          <path d="M494 388 V448" />
          <path d="M376 530 V590" />
        </g>
        <g fill="#d9f5ff" stroke="url(#cian)" strokeWidth="4">
          <circle cx="292" cy="390" r="19" />
          <circle cx="306" cy="444" r="19" />
          <circle cx="330" cy="498" r="19" />
          <circle cx="340" cy="288" r="19" />
          <circle cx="340" cy="356" r="19" />
          <circle cx="404" cy="296" r="19" />
          <circle cx="404" cy="354" r="19" />
          <circle cx="448" cy="322" r="19" />
          <circle cx="448" cy="388" r="19" />
          <circle cx="494" cy="388" r="19" />
          <circle cx="494" cy="448" r="19" />
          <circle cx="432" cy="590" r="19" />
          <circle cx="376" cy="530" r="19" />
        </g>
      </svg>
    </div>
  );
}
