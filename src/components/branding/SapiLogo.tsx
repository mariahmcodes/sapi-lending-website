import React from "react";

interface SapiLogoProps {
  size?: number;
  color?: string;
  className?: string;
}

const SapiLogo: React.FC<SapiLogoProps> = ({
  size = 200,
  color = "#A3E635", // lime premium
  className = "",
}) => {
  const cx = 100;
  const cy = 100;
  const strokeWidth = 2.5;

  const orbits6 = [0, 30, 60, 90, 120, 150];
  const orbits3 = [0, 60, 120];

  const outerRx = 55;
  const outerRy = 25;

  const midRx = 35;
  const midRy = 15;

  const innerRx = 18;
  const innerRy = 8;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`animate-spin-slow ${className}`}
      role="img"
      aria-labelledby="sapiLogoTitle"
    >
      <title id="sapiLogoTitle">Símbolo Sapi Lending</title>

      {/* ÓRBITAS EXTERNAS */}
      {orbits6.map((angle, i) => (
        <ellipse
          key={`outer-${i}`}
          cx={cx}
          cy={cy}
          rx={outerRx}
          ry={outerRy}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}

      {/* ÓRBITAS INTERMEDIÁRIAS */}
      {orbits6.map((angle, i) => (
        <ellipse
          key={`mid-${i}`}
          cx={cx}
          cy={cy}
          rx={midRx}
          ry={midRy}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}

      {/* ÓRBITAS INTERNAS */}
      {orbits3.map((angle, i) => (
        <ellipse
          key={`inner-${i}`}
          cx={cx}
          cy={cy}
          rx={innerRx}
          ry={innerRy}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      ))}

      {/* NÚCLEO */}
      <circle cx={cx} cy={cy} r={3} fill={color} />

      {/* ANIMAÇÃO */}
      <style jsx global>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>
    </svg>
  );
};

export default SapiLogo;
