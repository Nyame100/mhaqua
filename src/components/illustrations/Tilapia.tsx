interface TilapiaProps {
  className?: string;
}

export function Tilapia({ className = "" }: TilapiaProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 160"
      role="img"
      aria-label="Illustration of a tilapia"
      className={`h-auto ${className}`}
    >
      <path
        d="M110 44l8-26 14 20 10-24 14 21 12-23 14 22 14-20 14 22 16-18 14 24 22-14c28 12 48 32 56 47-28-15-78-29-208-31z"
        fill="#0F5C3B"
      />
      <path
        d="M325 90c25-25 50-35 65-38-8 23-8 53 0 76-15-3-40-13-65-38z"
        fill="#0F5C3B"
      />
      <path
        d="M40 90C60 50 130 30 220 40c60 8 100 30 110 50-10 20-50 40-110 46-90 8-160-11-180-46z"
        fill="#18774E"
      />
      <path
        d="M46 100c30 22 100 34 174 30 50-3 90-16 106-32-12 18-50 34-106 38-84 7-150-6-174-36z"
        fill="#8FD3B0"
      />
      <path d="M150 128c10 14 30 20 46 18-12-8-26-14-46-18z" fill="#0F5C3B" />
      <g stroke="#0F5C3B" strokeWidth="2" fill="none" opacity=".55">
        <path d="M150 50v80M190 46v88M230 46v86M270 54v70" />
      </g>
      <path
        d="M110 60c10 20 10 45-2 65"
        stroke="#0F5C3B"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="76" cy="82" r="6.5" fill="#FFFFFF" />
      <circle cx="77" cy="82" r="3.2" fill="#062A3D" />
      <path
        d="M42 94c6 2 10 2 14 0"
        stroke="#0F5C3B"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
