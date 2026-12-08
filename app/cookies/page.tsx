import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Markdown } from "@/components/Markdown";

export const metadata: Metadata = { title: "Cookies" };

export default function Page() {
  const source = readFileSync(join(process.cwd(), "content/cookies.md"), "utf8");

  return (
    <main className="wrap legal">
      <Markdown source={source} />
    </main>
  );
}
