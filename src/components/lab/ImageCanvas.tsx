import React from "react";

type Props = {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  label: string;
  className?: string;
};

/**
 * One image panel in a lab. The frame has a fixed height (see `.stage-frame`
 * in index.css) so side-by-side panels always line up, whatever size the
 * image inside is. The canvas is scaled down to fit, never stretched.
 */
export const ImageCanvas: React.FC<Props> = ({
  canvasRef,
  label,
  className = "",
}) => (
  <figure className={`min-w-0 space-y-2 ${className}`}>
    <figcaption className="text-xs font-semibold uppercase tracking-wide text-slate-500">
      {label}
    </figcaption>
    <div className="stage-frame">
      <canvas ref={canvasRef} className="rounded shadow-sm" />
    </div>
  </figure>
);
