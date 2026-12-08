import React from 'react';

interface CardBackdropSvgProps {
  svgInner: string;
  accent: string;
}

export function CardBackdropSvg({ svgInner, accent }: CardBackdropSvgProps) {
  return (
    <div
      style={{ color: accent }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20"
    >
      <svg
        viewBox="0 0 200 200"
        className="w-56 h-56"
        dangerouslySetInnerHTML={{ __html: svgInner }}
      />
    </div>
  );
}

export default CardBackdropSvg;
