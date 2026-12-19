"use client";

/**
 * Hero 右侧原创朱红单色线稿插画（手绘 Agent 工作台 + 麦穗农学彩蛋）
 */
export function HeroWorkbenchSketchSvg({ className = "w-full max-w-[440px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="手绘 AI 产品工作台线稿插画"
    >
      <rect
        x="110"
        y="46"
        width="260"
        height="212"
        rx="10"
        fill="#fffbf5"
        fillOpacity="0.45"
        stroke="#e35342"
        strokeWidth="2.8"
      />
      <path d="M110 74H370" stroke="#e35342" strokeWidth="2.4" />
      <circle cx="126" cy="60" r="4" stroke="#e35342" strokeWidth="2" />
      <circle cx="140" cy="60" r="4" stroke="#e35342" strokeWidth="2" />
      <text
        x="240"
        y="64"
        textAnchor="middle"
        fill="#e35342"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="2"
      >
        AGENT_NOTEBOOK.V2
      </text>

      <rect x="134" y="96" width="126" height="36" rx="8" stroke="#e35342" strokeWidth="2.2" />
      <path d="M148 114L154 120L164 108" stroke="#e35342" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M174 114H244" stroke="#e35342" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" />

      <rect x="276" y="96" width="72" height="58" rx="8" stroke="#e35342" strokeWidth="2" />
      <path
        d="M286 140L300 128L314 132L334 109"
        stroke="#e35342"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="334" cy="109" r="3.5" fill="#e35342" />

      <g>
        <rect
          x="150"
          y="150"
          width="96"
          height="66"
          rx="10"
          fill="#f5ece3"
          stroke="#e35342"
          strokeWidth="2.6"
          transform="rotate(-5 198 183)"
        />
        <text
          x="198"
          y="178"
          textAnchor="middle"
          fill="#e35342"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="700"
          transform="rotate(-5 198 183)"
        >
          EVAL PASS
        </text>
        <path
          d="M172 192H224M176 202H214"
          stroke="#e35342"
          strokeWidth="2"
          strokeLinecap="round"
          transform="rotate(-5 198 183)"
        />

        <circle cx="288" cy="198" r="24" fill="#f5ece3" stroke="#e35342" strokeWidth="2.6" />
        <path d="M268 190C276 176 298 175 308 188" stroke="#e35342" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="280" cy="199" r="2.2" fill="#e35342" />
        <circle cx="296" cy="199" r="2.2" fill="#e35342" />
        <path d="M282 208C285.5 212 290.5 212 294 208" stroke="#e35342" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M266 258C268 232 276 222 288 222C300 222 308 232 310 258" stroke="#e35342" strokeWidth="2.6" />
        <path d="M270 232C258 224 248 210 242 202" stroke="#e35342" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      <g transform="translate(152, 22)">
        <path d="M0 24C0 14 7 8 15 10C21 12 25 18 24 24" stroke="#e35342" strokeWidth="2.2" fill="#f5ece3" />
        <circle cx="17" cy="16" r="1.5" fill="#e35342" />
        <path d="M24 17L29 19L24 21" stroke="#e35342" strokeWidth="1.8" strokeLinejoin="round" />
      </g>
      <g transform="translate(186, 25)">
        <path d="M0 21C0 12 6 7 13 9C18 11 21 15 20 21" stroke="#e35342" strokeWidth="2" fill="#f5ece3" />
        <circle cx="13" cy="14" r="1.4" fill="#e35342" />
      </g>

      <g transform="translate(382, 130)">
        <path d="M26 130C28 92 22 58 10 20" stroke="#e35342" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="14" cy="40" rx="8" ry="4.5" transform="rotate(-32 14 40)" stroke="#e35342" strokeWidth="2" fill="#f5ece3" />
        <ellipse cx="26" cy="54" rx="8" ry="4.5" transform="rotate(28 26 54)" stroke="#e35342" strokeWidth="2" fill="#f5ece3" />
        <ellipse cx="18" cy="70" rx="9" ry="4.8" transform="rotate(-32 18 70)" stroke="#e35342" strokeWidth="2" fill="#f5ece3" />
        <ellipse cx="32" cy="84" rx="9" ry="4.8" transform="rotate(28 32 84)" stroke="#e35342" strokeWidth="2" fill="#f5ece3" />
        <ellipse cx="22" cy="100" rx="9" ry="4.8" transform="rotate(-32 22 100)" stroke="#e35342" strokeWidth="2" fill="#f5ece3" />
      </g>

      <path
        d="M52 260C52 238 66 226 78 234C82 212 104 206 118 222C128 214 146 224 146 242C154 244 160 252 160 260"
        fill="#f5ece3"
        stroke="#e35342"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24 260H436" stroke="#e35342" strokeWidth="2.2" strokeLinecap="round" />

      <g transform="translate(56, 98) rotate(-14)">
        <rect x="0" y="0" width="44" height="32" rx="7" fill="#f5ece3" stroke="#e35342" strokeWidth="2.2" />
        <text x="22" y="20" textAnchor="middle" fill="#e35342" fontSize="11" fontFamily="monospace" fontWeight="700">
          {">_"}
        </text>
      </g>

      <path
        d="M398 54L401.5 65.5L413 69L401.5 72.5L398 84L394.5 72.5L383 69L394.5 65.5L398 54Z"
        stroke="#e35342"
        strokeWidth="2"
        fill="#e35342"
        fillOpacity="0.18"
      />
    </svg>
  );
}

/**
 * 朱红手写签名 "Jiahui :)"
 */
export function SignatureSvg({ className = "h-11 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 185 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Jiahui 手写签名"
    >
      <path
        d="M12 12C24 10 42 8 54 9M34 11C31 24 26 42 15 44C8 45 6 39 10 34"
        stroke="#e35342"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M49 23L46 37M51 16H51.5" stroke="#e35342" strokeWidth="3.8" strokeLinecap="round" />
      <path
        d="M72 28C65 25 58 29 58 35C58 40 66 40 71 33L72 39"
        stroke="#e35342"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84 14L81 38M83 28C88 23 96 24 96 32L95 39"
        stroke="#e35342"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M108 25L107 34C107 39 115 39 119 32L120 25L119 38"
        stroke="#e35342"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M132 25L131 38M133 17H133.5" stroke="#e35342" strokeWidth="3.8" strokeLinecap="round" />
      <circle cx="151" cy="24" r="2.2" fill="#e35342" />
      <circle cx="160" cy="24" r="2.2" fill="#e35342" />
      <path d="M148 31C152 37 161 36 165 29" stroke="#e35342" strokeWidth="3" strokeLinecap="round" />
      <path d="M146 18C152 14 162 15 168 20" stroke="#e35342" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.65" />
    </svg>
  );
}

/**
 * 原创朱红印章
 */
export function ChineseSealSvg({
  char = "实",
  sub = "AI",
  className = "h-20 w-14",
}: {
  char?: string;
  sub?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`朱红印章 ${char}`}
    >
      <rect x="4" y="4" width="56" height="82" rx="14" fill="#e35342" />
      <rect x="9" y="9" width="46" height="72" rx="10" stroke="#171717" strokeWidth="2.2" strokeOpacity="0.35" />
      <circle cx="14" cy="18" r="1.5" fill="#f5ece3" fillOpacity="0.45" />
      <circle cx="50" cy="70" r="1.8" fill="#f5ece3" fillOpacity="0.4" />
      <path d="M18 44H46" stroke="#171717" strokeWidth="2" strokeOpacity="0.45" strokeDasharray="3 3" />
      <text x="32" y="36" textAnchor="middle" fill="#171717" fontSize="24" fontWeight="700" fontFamily="Noto Serif SC, Songti SC, serif">
        {char}
      </text>
      <text x="32" y="66" textAnchor="middle" fill="#f5ece3" fontSize="16" fontWeight="700" fontFamily="monospace" letterSpacing="2">
        {sub}
      </text>
    </svg>
  );
}

export function ChalkCoffeeSvg({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M22 30H54V56C54 62 49 66 43 66H33C27 66 22 62 22 56V30Z" stroke="#f5ece3" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M54 36H61C65 36 67 40 67 44C67 49 64 52 59 52H54" stroke="#f5ece3" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 68H60" stroke="#f5ece3" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M30 22C28 18 33 15 31 11M40 22C38 17 44 15 41 10M49 22C47 18 52 16 50 12" stroke="#f5ece3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ChalkSproutSvg({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M40 66V34" stroke="#f5ece3" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M40 44C28 42 20 33 22 22C33 22 40 30 40 44Z" stroke="#f5ece3" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M40 36C52 34 60 25 58 14C47 14 40 22 40 36Z" stroke="#f5ece3" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 66H56" stroke="#f5ece3" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 4" />
    </svg>
  );
}

export function ChalkSmilingCrtSvg({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 96" fill="none" className={className} aria-hidden="true">
      <path d="M22 18L84 14L92 22L88 64L24 68L16 58L22 18Z" stroke="#f5ece3" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M26 24L76 21L74 56L26 59L26 24Z" stroke="#f5ece3" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="42" cy="39" r="2.2" fill="#f5ece3" />
      <circle cx="60" cy="38" r="2.2" fill="#f5ece3" />
      <path d="M44 47C48 52 55 51 59 46" stroke="#f5ece3" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 68L86 64L92 78L20 84L18 68Z" stroke="#f5ece3" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M32 76H58" stroke="#f5ece3" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="76" cy="73" r="3" stroke="#f5ece3" strokeWidth="2" />
    </svg>
  );
}

export function ChalkFlowerSvg({ className = "h-20 w-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 90" fill="none" className={className} aria-hidden="true">
      <circle cx="45" cy="32" r="7" stroke="#f5ece3" strokeWidth="2.2" />
      <circle cx="45" cy="18" r="8" stroke="#f5ece3" strokeWidth="2" />
      <circle cx="58" cy="28" r="8" stroke="#f5ece3" strokeWidth="2" />
      <circle cx="54" cy="43" r="8" stroke="#f5ece3" strokeWidth="2" />
      <circle cx="36" cy="43" r="8" stroke="#f5ece3" strokeWidth="2" />
      <circle cx="32" cy="28" r="8" stroke="#f5ece3" strokeWidth="2" />
      <path d="M45 50C44 62 47 72 45 82" stroke="#f5ece3" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M45 64C34 62 28 56 26 52" stroke="#f5ece3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
