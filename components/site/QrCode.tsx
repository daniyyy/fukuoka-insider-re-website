import QRCode from "qrcode";

/** SVG markup for a fixed, trusted URL from config/site.ts. */
export async function qrSvg(value: string): Promise<string> {
  return QRCode.toString(value, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#1b2926", light: "#00000000" } });
}

/** Server-rendered QR code for a fixed, trusted URL from config/site.ts. */
export async function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const svg = await qrSvg(value);
  return <span className={["fi-qr", className].filter(Boolean).join(" ")} role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />;
}
