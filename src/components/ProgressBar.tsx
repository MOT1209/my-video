import React, { useMemo } from "react";

export const ProgressBar: React.FC<{
  progress: number;
}> = ({ progress }) => {
  // Clamp so aria-valuenow and the fill never leave the 0-100 range.
  const clamped = Math.min(1, Math.max(0, progress));
  const fill: React.CSSProperties = useMemo(() => {
    return {
      width: `${clamped * 100}%`,
    };
  }, [clamped]);

  return (
    <div>
      <div
        role="progressbar"
        aria-label="تقدّم التصيير"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped * 100)}
        className="w-full h-2.5 rounded-md overflow-hidden appearance-none bg-unfocused-border-color mt-2.5 mb-6"
      >
        <div className="bg-foreground h-2.5" style={fill}></div>
      </div>
    </div>
  );
};
