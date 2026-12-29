export type FeedStage = "starter" | "grower" | "finisher";

interface FeedBagProps {
  stage: FeedStage;
  className?: string;
}

interface BagProps {
  className: string;
}

function StarterBag({ className }: BagProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 300"
      role="img"
      aria-label="MHAqua Starter feed bag"
      className={`h-auto ${className}`}
    >
      <path
        d="M14 26h192l6 252c0 9-7 16-16 16H24c-9 0-16-7-16-16z"
        fill="#FFFFFF"
        stroke="#D3E4EA"
        strokeWidth="1.5"
      />
      <path
        d="M14 26 L18 14 L22 26 L26 14 L30 26 L34 14 L38 26 L42 14 L46 26 L50 14 L54 26 L58 14 L62 26 L66 14 L70 26 L74 14 L78 26 L82 14 L86 26 L90 14 L94 26 L98 14 L102 26 L106 14 L110 26 L114 14 L118 26 L122 14 L126 26 L130 14 L134 26 L138 14 L142 26 L146 14 L150 26 L154 14 L158 26 L162 14 L166 26 L170 14 L174 26 L178 14 L182 26 L186 14 L190 26 L194 14 L198 26 L202 14 L206 26 V40 H14z"
        fill="#0F5C3B"
      />
      <path
        d="M10 192h200l2 86c0 9-7 16-16 16H24c-9 0-16-7-16-16z"
        fill="#18774E"
      />
      <g transform="translate(30 56)">
        <circle cx="11" cy="11" r="11" fill="#0E86B0" />
        <path
          d="M3.5 11.3c2-3 5-4.2 7.8-3.2 1.5.5 2.7 1.4 3.7 2.7-1 1.3-2.2 2.2-3.7 2.7-2.8 1-5.8-.2-7.8-2.2z"
          fill="#FFFFFF"
        />
        <path d="M15 10.8l3-2.4v4.8z" fill="#FFFFFF" />
        <text
          x="28"
          y="16"
          style={{ fontFamily: "var(--font-bricolage)" }}
          fontWeight="800"
          fontSize="15"
          fill="#062A3D"
          letterSpacing="-0.4"
        >
          MH<tspan fill="#0E86B0">Aqua</tspan>
        </text>
      </g>
      <circle cx="178" cy="68" r="21" fill="#18774E" />
      <text
        x="178"
        y="67"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="12"
        fill="#FFFFFF"
      >
        [XX]%
      </text>
      <text
        x="178"
        y="78"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="600"
        fontSize="6.5"
        fill="#FFFFFF"
        letterSpacing=".5"
      >
        PROTEIN
      </text>
      <text
        x="30"
        y="118"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="1.6"
        fill="#0F5C3B"
      >
        FLOATING FISH FEED
      </text>
      <text
        x="28"
        y="156"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="38"
        fill="#062A3D"
        letterSpacing="-1.2"
      >
        Starter
      </text>
      <text
        x="30"
        y="176"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="500"
        fontSize="10"
        fill="#4A6573"
      >
        Catfish &amp; tilapia · Fry &amp; fingerlings
      </text>
      <g stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="1.5" fill="none">
        <circle cx="196" cy="270" r="18" />
        <circle cx="196" cy="270" r="32" />
        <circle cx="196" cy="270" r="46" />
      </g>
      <text
        x="28"
        y="222"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="10"
        letterSpacing="1.4"
        fill="#FFFFFF"
        fillOpacity=".8"
      >
        STAGE 1
      </text>
      <text
        x="28"
        y="246"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="20"
        fill="#FFFFFF"
      >
        [0.8–1.5] mm
      </text>
      <text
        x="28"
        y="276"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="10"
        letterSpacing="1"
        fill="#FFFFFF"
      >
        NET [15] KG
      </text>
    </svg>
  );
}

function GrowerBag({ className }: BagProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 300"
      role="img"
      aria-label="MHAqua Grower feed bag"
      className={`h-auto ${className}`}
    >
      <path
        d="M14 26h192l6 252c0 9-7 16-16 16H24c-9 0-16-7-16-16z"
        fill="#FFFFFF"
        stroke="#D3E4EA"
        strokeWidth="1.5"
      />
      <path
        d="M14 26 L18 14 L22 26 L26 14 L30 26 L34 14 L38 26 L42 14 L46 26 L50 14 L54 26 L58 14 L62 26 L66 14 L70 26 L74 14 L78 26 L82 14 L86 26 L90 14 L94 26 L98 14 L102 26 L106 14 L110 26 L114 14 L118 26 L122 14 L126 26 L130 14 L134 26 L138 14 L142 26 L146 14 L150 26 L154 14 L158 26 L162 14 L166 26 L170 14 L174 26 L178 14 L182 26 L186 14 L190 26 L194 14 L198 26 L202 14 L206 26 V40 H14z"
        fill="#0B6A8C"
      />
      <path
        d="M10 192h200l2 86c0 9-7 16-16 16H24c-9 0-16-7-16-16z"
        fill="#0E86B0"
      />
      <g transform="translate(30 56)">
        <circle cx="11" cy="11" r="11" fill="#0E86B0" />
        <path
          d="M3.5 11.3c2-3 5-4.2 7.8-3.2 1.5.5 2.7 1.4 3.7 2.7-1 1.3-2.2 2.2-3.7 2.7-2.8 1-5.8-.2-7.8-2.2z"
          fill="#FFFFFF"
        />
        <path d="M15 10.8l3-2.4v4.8z" fill="#FFFFFF" />
        <text
          x="28"
          y="16"
          style={{ fontFamily: "var(--font-bricolage)" }}
          fontWeight="800"
          fontSize="15"
          fill="#062A3D"
          letterSpacing="-0.4"
        >
          MH<tspan fill="#0E86B0">Aqua</tspan>
        </text>
      </g>
      <circle cx="178" cy="68" r="21" fill="#0E86B0" />
      <text
        x="178"
        y="67"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="12"
        fill="#FFFFFF"
      >
        [XX]%
      </text>
      <text
        x="178"
        y="78"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="600"
        fontSize="6.5"
        fill="#FFFFFF"
        letterSpacing=".5"
      >
        PROTEIN
      </text>
      <text
        x="30"
        y="118"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="1.6"
        fill="#0B6A8C"
      >
        FLOATING FISH FEED
      </text>
      <text
        x="28"
        y="156"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="38"
        fill="#062A3D"
        letterSpacing="-1.2"
      >
        Grower
      </text>
      <text
        x="30"
        y="176"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="500"
        fontSize="10"
        fill="#4A6573"
      >
        Catfish &amp; tilapia · Juveniles
      </text>
      <g stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="1.5" fill="none">
        <circle cx="196" cy="270" r="18" />
        <circle cx="196" cy="270" r="32" />
        <circle cx="196" cy="270" r="46" />
      </g>
      <text
        x="28"
        y="222"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="10"
        letterSpacing="1.4"
        fill="#FFFFFF"
        fillOpacity=".8"
      >
        STAGE 2
      </text>
      <text
        x="28"
        y="246"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="20"
        fill="#FFFFFF"
      >
        [2–3] mm
      </text>
      <text
        x="28"
        y="276"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="10"
        letterSpacing="1"
        fill="#FFFFFF"
      >
        NET [15] KG
      </text>
    </svg>
  );
}

function FinisherBag({ className }: BagProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 300"
      role="img"
      aria-label="MHAqua Finisher feed bag"
      className={`h-auto ${className}`}
    >
      <path
        d="M14 26h192l6 252c0 9-7 16-16 16H24c-9 0-16-7-16-16z"
        fill="#FFFFFF"
        stroke="#D3E4EA"
        strokeWidth="1.5"
      />
      <path
        d="M14 26 L18 14 L22 26 L26 14 L30 26 L34 14 L38 26 L42 14 L46 26 L50 14 L54 26 L58 14 L62 26 L66 14 L70 26 L74 14 L78 26 L82 14 L86 26 L90 14 L94 26 L98 14 L102 26 L106 14 L110 26 L114 14 L118 26 L122 14 L126 26 L130 14 L134 26 L138 14 L142 26 L146 14 L150 26 L154 14 L158 26 L162 14 L166 26 L170 14 L174 26 L178 14 L182 26 L186 14 L190 26 L194 14 L198 26 L202 14 L206 26 V40 H14z"
        fill="#062A3D"
      />
      <path
        d="M10 192h200l2 86c0 9-7 16-16 16H24c-9 0-16-7-16-16z"
        fill="#0A3A52"
      />
      <g transform="translate(30 56)">
        <circle cx="11" cy="11" r="11" fill="#0E86B0" />
        <path
          d="M3.5 11.3c2-3 5-4.2 7.8-3.2 1.5.5 2.7 1.4 3.7 2.7-1 1.3-2.2 2.2-3.7 2.7-2.8 1-5.8-.2-7.8-2.2z"
          fill="#FFFFFF"
        />
        <path d="M15 10.8l3-2.4v4.8z" fill="#FFFFFF" />
        <text
          x="28"
          y="16"
          style={{ fontFamily: "var(--font-bricolage)" }}
          fontWeight="800"
          fontSize="15"
          fill="#062A3D"
          letterSpacing="-0.4"
        >
          MH<tspan fill="#0E86B0">Aqua</tspan>
        </text>
      </g>
      <circle cx="178" cy="68" r="21" fill="#0A3A52" />
      <text
        x="178"
        y="67"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="12"
        fill="#FFFFFF"
      >
        [XX]%
      </text>
      <text
        x="178"
        y="78"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="600"
        fontSize="6.5"
        fill="#FFFFFF"
        letterSpacing=".5"
      >
        PROTEIN
      </text>
      <text
        x="30"
        y="118"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="8.5"
        letterSpacing="1.6"
        fill="#062A3D"
      >
        FLOATING FISH FEED
      </text>
      <text
        x="28"
        y="156"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="38"
        fill="#062A3D"
        letterSpacing="-1.2"
      >
        Finisher
      </text>
      <text
        x="30"
        y="176"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="500"
        fontSize="10"
        fill="#4A6573"
      >
        Catfish &amp; tilapia · Grow-out to harvest
      </text>
      <g stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="1.5" fill="none">
        <circle cx="196" cy="270" r="18" />
        <circle cx="196" cy="270" r="32" />
        <circle cx="196" cy="270" r="46" />
      </g>
      <text
        x="28"
        y="222"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="10"
        letterSpacing="1.4"
        fill="#FFFFFF"
        fillOpacity=".8"
      >
        STAGE 3
      </text>
      <text
        x="28"
        y="246"
        style={{ fontFamily: "var(--font-bricolage)" }}
        fontWeight="800"
        fontSize="20"
        fill="#FFFFFF"
      >
        [4–6] mm
      </text>
      <text
        x="28"
        y="276"
        style={{ fontFamily: "var(--font-inter)" }}
        fontWeight="700"
        fontSize="10"
        letterSpacing="1"
        fill="#FFFFFF"
      >
        NET [15] KG
      </text>
    </svg>
  );
}

export function FeedBag({ stage, className = "" }: FeedBagProps) {
  if (stage === "starter") return <StarterBag className={className} />;
  if (stage === "grower") return <GrowerBag className={className} />;
  return <FinisherBag className={className} />;
}
