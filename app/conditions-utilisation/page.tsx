import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Markdown } from "@/components/Markdown";

export const metadata: Metadata = { title: "Conditions d’utilisation" };

export default function Page() {
  const source = readFileSync(join(process.cwd(), "content/cgu.md"), "utf8");

  return (
    <main className="wrap legal">
      <Markdown source={source} />
    </main>
  );
}
