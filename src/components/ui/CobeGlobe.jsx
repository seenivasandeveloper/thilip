import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { useReducedMotion } from "framer-motion";

/**
 * Clean Apple/Google light WebGL globe pinned to Coimbatore, India (#1A73E8 blue marker).
 */
export default function CobeGlobe({ dark = false, className = "" }) {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let phi = 4.2;
    let globe = null;

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: 500,
        height: 500,
        phi,
        theta: 0.25,
        dark: dark ? 1 : 0,
        diffuse: 1.2,
        mapSamples: 14000,
        mapBrightness: dark ? 3.5 : 2.0,
        baseColor: dark ? [0.1, 0.28, 0.72] : [0.92, 0.94, 0.98],
        markerColor: [0.22, 0.74, 0.97],
        glowColor: dark ? [0.18, 0.48, 0.92] : [0.85, 0.9, 0.98],
        markers: [{ location: [11.0168, 76.9558], size: 0.1 }],
        onRender: (state) => {
          state.phi = phi;
          if (!prefersReduced) phi += 0.0035;
        }
      });
    } catch {
      // Fallback if WebGL unavailable
    }

    return () => {
      globe?.destroy();
    };
  }, [dark, prefersReduced]);

  return (
    <div className={`relative mx-auto flex aspect-square w-full max-w-[240px] items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", aspectRatio: "1 / 1" }}
        aria-label="Interactive 3D globe pinned to Coimbatore, Tamil Nadu, India"
      />
    </div>
  );
}
