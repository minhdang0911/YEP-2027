import { useEffect, useRef } from "react";
import { renderIkyQrToCanvas } from "../utils/renderIkyQr";

export default function IkyQrCanvas({ value, size = 420, marginModules = 2, className, style }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    renderIkyQrToCanvas(canvasRef.current, value, size, { marginModules });
  }, [value, size, marginModules]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={style}
      aria-label="Mã QR iKY"
    />
  );
}
