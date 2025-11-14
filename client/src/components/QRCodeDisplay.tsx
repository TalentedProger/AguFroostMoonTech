import { useEffect, useRef } from "react";
import QRCode from "qrcode";
import { Card } from "@/components/ui/card";

interface Props {
  url: string;
  label?: string;
}

export default function QRCodeDisplay({ url, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        url,
        {
          width: 200,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
        },
        (error) => {
          if (error) console.error("QR Code generation error:", error);
        }
      );
    }
  }, [url]);

  return (
    <Card className="p-6 inline-flex flex-col items-center gap-4">
      <canvas ref={canvasRef} data-testid="qr-code" />
      {label && (
        <p className="text-sm text-center text-muted-foreground max-w-[200px]">
          {label}
        </p>
      )}
    </Card>
  );
}
