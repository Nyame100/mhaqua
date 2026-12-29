interface CatfishProps {
  className?: string;
}

export function Catfish({ className = "" }: CatfishProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 160"
      role="img"
      aria-label="Illustration of a catfish"
      className={`h-auto ${className}`}
    >
      <path
        d="M120 50C180 36 262 42 334 66l-8 6C262 54 190 50 124 57z"
        fill="#06506B"
      />
      <path
        d="M150 104c50 10 120 6 180-20l-4 8c-60 24-128 28-180 20z"
        fill="#06506B"
      />
      <path
        d="M345 78c20-18 40-23 47-20-7 17-7 27 0 42-7 3-27-2-47-22z"
        fill="#06506B"
      />
      <path
        d="M40 80C60 50 120 45 200 52c70 6 120 14 150 26-30 14-80 22-150 26-80 6-140 4-160-24z"
        fill="#0B6A8C"
      />
      <path
        d="M48 88c40 14 100 18 152 16 60-3 110-10 146-24-28 14-78 22-146 26-74 5-128 2-152-18z"
        fill="#5DB4D3"
      />
      <path d="M95 92c5 18 20 26 30 24-7-10-15-18-25-24z" fill="#06506B" />
      <circle cx="72" cy="71" r="4.5" fill="#FFFFFF" />
      <circle cx="73" cy="71" r="2.2" fill="#062A3D" />
      <g stroke="#06506B" strokeWidth="2.4" fill="none" strokeLinecap="round">
        <path d="M46 76C30 62 20 56 6 58" />
        <path d="M46 85C30 100 22 108 8 112" />
        <path d="M52 70C42 50 38 40 28 30" />
        <path d="M50 90C44 106 40 116 34 126" />
      </g>
    </svg>
  );
}
