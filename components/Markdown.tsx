import type { ReactNode } from "react";

/** Rendu du sous-ensemble Markdown des textes légaux : titres, paragraphes, listes, tableaux, gras. */
function inline(text: string): ReactNode[] {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

const cells = (row: string) =>
  row
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

export function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r\n?/g, "\n").trim().split(/\n{2,}|\n(?=#)|(?<=^#.*)\n/m);

  return blocks.map((block, i) => {
    const lines = block.split("\n").filter(Boolean);
    const heading = /^(#{1,3})\s+(.*)$/.exec(lines[0] ?? "");
    if (heading) {
      const Tag = `h${heading[1].length}` as "h1" | "h2" | "h3";
      return <Tag key={i}>{inline(heading[2])}</Tag>;
    }
    if (lines[0]?.startsWith("|")) {
      const [head, , ...rows] = lines;
      return (
        <div key={i} className="legal-table">
          <table>
            <thead>
              <tr>
                {cells(head).map((c, j) => (
                  <th key={j}>{inline(c)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>
                  {cells(row).map((c, j) => (
                    <td key={j}>{inline(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    if (lines[0]?.startsWith("- ")) {
      return (
        <ul key={i}>
          {lines.map((l, j) => (
            <li key={j}>{inline(l.replace(/^- /, ""))}</li>
          ))}
        </ul>
      );
    }
    return lines.length ? <p key={i}>{inline(lines.join(" "))}</p> : null;
  });
}
