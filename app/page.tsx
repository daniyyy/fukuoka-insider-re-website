import { permanentRedirect } from "next/navigation";

export default function Home() {
  // Same as worker/index.ts: "/" moves permanently to the Chinese home page.
  permanentRedirect("/zh-TW");
}
