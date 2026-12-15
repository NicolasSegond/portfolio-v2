import Image from "next/image";
import { Briefcase } from "lucide-react";
import type { Project } from "@/data/portfolio";

/**
 * A project's picture, filling its (positioned) parent: the screenshot, or a drawn cover
 * for work that can't be shown. The cover repeats the title, so it is hidden from screen readers.
 */
export function ProjectCover({ project, alt, sizes, className = "" }: { project: Project; alt: string; sizes: string; className?: string }) {
  if (project.image) return <Image src={project.image} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />;

  return (
    <span aria-hidden="true" className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#4C1D95] via-[#312E81] to-[#0C4A6E] ${className}`}>
      <span className="flex flex-col items-center gap-2 text-white/85">
        <Briefcase size={34} strokeWidth={1.5} />
        <span className="text-[12px] font-semibold tracking-wide">{project.frame}</span>
      </span>
    </span>
  );
}
