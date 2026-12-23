import { useEffect, useRef } from "react";
import { renderIkyQrToCanvas } from "../utils/renderIkyQr";

export default function IkyQrCanvas({ value, size = 420, className, style }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    renderIkyQrToCanvas(canvasRef.current, value, size);
  }, [value, size]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={style}
      aria-label="Mã QR iKY"
    />
  );
}
