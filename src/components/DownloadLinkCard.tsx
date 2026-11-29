import type { ReactNode } from "react";
import { Download, FileArchive, FileText } from "lucide-react";

function getFileName(href: string): string {
  const path = href.split("#")[0].split("?")[0];
  const name = path.split("/").filter(Boolean).pop() ?? path;
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
}

function getExtension(fileName: string): string {
  const dot = fileName.lastIndexOf(".");
  return dot > 0 ? fileName.slice(dot + 1).toUpperCase() : "";
}

/** Card for a standalone link to a site-local file: same look as DocLinkCard, but downloads. */
export function DownloadLinkCard({ href, children }: { href: string; children: ReactNode }) {
  const fileName = getFileName(href);
  const extension = getExtension(fileName);
  const explicitTitle = typeof children === "string" ? children.trim() : "";
  const title = explicitTitle || fileName;
  const Icon = extension === "PDF" ? FileText : FileArchive;

  return (
    <a
      href={href}
      download={fileName}
      className="my-2 flex items-center gap-3.5 px-4 py-3 rounded-lg border border-border/80 bg-card hover:bg-muted/40 hover:border-border transition-all duration-150 no-underline group not-prose"
    >
      <div className="shrink-0 w-8 h-8 rounded-md bg-muted/60 border border-border/40 flex items-center justify-center">
        <Icon className="w-4 h-4 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
          {title}
        </div>
        <div className="text-xs text-muted-foreground/70 truncate mt-0.5 font-mono">
          {extension ? `${extension} · ${fileName}` : fileName}
        </div>
      </div>
      <Download
        size={16}
        className="shrink-0 text-muted-foreground/40 group-hover:text-muted-foreground group-hover:translate-y-0.5 transition-all"
      />
    </a>
  );
}
