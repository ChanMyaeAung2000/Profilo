"use client";

export default function DeveloperIllustration() {
  return (
    <div className="w-72 h-72 mx-auto mb-8 relative">
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Chair back */}
        <rect x="188" y="300" width="24" height="30" rx="4" className="fill-zinc-500 dark:fill-zinc-500" />

        {/* Chair seat */}
        <rect x="172" y="328" width="56" height="10" rx="3" className="fill-zinc-500 dark:fill-zinc-500" />

        {/* Chair legs */}
        <rect x="174" y="338" width="6" height="40" rx="2" className="fill-zinc-500 dark:fill-zinc-500" />
        <rect x="220" y="338" width="6" height="40" rx="2" className="fill-zinc-500 dark:fill-zinc-500" />
        <rect x="190" y="338" width="6" height="40" rx="2" className="fill-zinc-500 dark:fill-zinc-500" />
        <rect x="206" y="338" width="6" height="40" rx="2" className="fill-zinc-500 dark:fill-zinc-500" />

        {/* Desk top */}
        <rect x="60" y="280" width="280" height="10" rx="4" className="fill-zinc-400 dark:fill-zinc-600" />

        {/* Desk legs */}
        <rect x="80" y="290" width="10" height="70" rx="2" className="fill-zinc-400 dark:fill-zinc-600" />
        <rect x="310" y="290" width="10" height="70" rx="2" className="fill-zinc-400 dark:fill-zinc-600" />

        {/* Monitor */}
        <rect x="130" y="170" width="140" height="110" rx="6" className="fill-zinc-700 dark:fill-zinc-300" />
        <rect x="138" y="178" width="124" height="88" rx="3" className="fill-blue-900 dark:fill-blue-950" />
        {/* Monitor base */}
        <rect x="180" y="280" width="40" height="6" rx="2" className="fill-zinc-500 dark:fill-zinc-500" />
        <rect x="193" y="272" width="14" height="10" rx="2" className="fill-zinc-500 dark:fill-zinc-500" />

        {/* Screen code lines */}
        <g className="opacity-60">
          <rect x="148" y="190" width="60" height="4" rx="1" className="fill-yellow-300" />
          <rect x="148" y="202" width="80" height="4" rx="1" className="fill-blue-300" />
          <rect x="148" y="214" width="45" height="4" rx="1" className="fill-green-300" />
          <rect x="148" y="226" width="70" height="4" rx="1" className="fill-purple-300" />
          <rect x="148" y="238" width="55" height="4" rx="1" className="fill-orange-300" />
          <rect x="148" y="250" width="35" height="4" rx="1" className="fill-pink-300" />
        </g>

        <rect x="130" y="170" width="140" height="110" rx="6" className="fill-transparent stroke-zinc-500 dark:stroke-zinc-400" strokeWidth="2" />

        {/* Boy - torso */}
        <rect x="185" y="288" width="30" height="40" rx="6" className="fill-blue-500 dark:fill-blue-600" />
        {/* Tshirt detail */}
        <rect x="188" y="294" width="24" height="3" rx="1" className="fill-blue-300 dark:fill-blue-400" />

        {/* Boy - head */}
        <circle cx="200" cy="272" r="20" className="fill-amber-300 dark:fill-amber-400" />

        {/* Boy - short hair (boy style) */}
        <ellipse cx="200" cy="258" rx="22" ry="10" className="fill-zinc-800 dark:fill-zinc-900" />
        <path d="M178 260 Q180 242 200 242 Q220 242 222 260" className="fill-zinc-800 dark:fill-zinc-900" />

        {/* Eyes */}
        <circle cx="192" cy="270" r="2.5" className="fill-zinc-800 dark:fill-zinc-900" />
        <circle cx="208" cy="270" r="2.5" className="fill-zinc-800 dark:fill-zinc-900" />

        {/* Smile */}
        <path d="M192 278 Q200 284 208 278" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" className="text-zinc-800 dark:text-zinc-900" />

        {/* Glasses */}
        <circle cx="192" cy="270" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" className="text-zinc-600 dark:text-zinc-400" />
        <circle cx="208" cy="270" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" className="text-zinc-600 dark:text-zinc-400" />
        <line x1="198" y1="270" x2="202" y2="270" stroke="currentColor" strokeWidth="1.5" className="text-zinc-600 dark:text-zinc-400" />

        {/* Boy - legs */}
        <rect x="192" y="328" width="8" height="34" rx="3" className="fill-zinc-600 dark:fill-zinc-500" />
        <rect x="200" y="328" width="8" height="34" rx="3" className="fill-zinc-600 dark:fill-zinc-500" />

        {/* Arms - typing */}
        <path d="M185 298 Q155 295 148 280" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" className="text-amber-300 dark:text-amber-400">
          <animateTransform attributeName="transform" type="rotate" values="-2 185 298;2 185 298;-2 185 298" dur="1.5s" repeatCount="indefinite" />
        </path>
        <path d="M215 298 Q245 295 252 280" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" className="text-amber-300 dark:text-amber-400">
          <animateTransform attributeName="transform" type="rotate" values="2 215 298;-2 215 298;2 215 298" dur="1.5s" repeatCount="indefinite" />
        </path>

        {/* Floating code symbols */}
        <g className="opacity-30">
          <text x="65" y="200" fontSize="14" fontFamily="monospace" className="fill-zinc-500 dark:fill-zinc-400">
            &lt;/&gt;
            <animate attributeName="y" values="200;190;200" dur="3s" repeatCount="indefinite" />
          </text>
          <text x="300" y="190" fontSize="12" fontFamily="monospace" className="fill-zinc-500 dark:fill-zinc-400">
            {'{ }'}
            <animate attributeName="y" values="190;180;190" dur="2.5s" repeatCount="indefinite" />
          </text>
          <text x="320" y="240" fontSize="10" fontFamily="monospace" className="fill-zinc-500 dark:fill-zinc-400">
            {'() =>'}
            <animate attributeName="y" values="240;232;240" dur="4s" repeatCount="indefinite" />
          </text>
          <text x="50" y="255" fontSize="11" fontFamily="monospace" className="fill-zinc-500 dark:fill-zinc-400">
            JS
            <animate attributeName="y" values="255;247;255" dur="3.5s" repeatCount="indefinite" />
          </text>
        </g>
      </svg>
    </div>
  );
}
