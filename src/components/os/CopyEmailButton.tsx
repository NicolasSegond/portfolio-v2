"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

/** Copies the email address, for visitors whose browser has no mail client set up (mailto does nothing). */
export function CopyEmailButton({ className, iconSize = 14 }: { className: string; iconSize?: number }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const t = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(t);
  }, [state]);

  const copy = () => {
    // The clipboard can be missing (http) or refused: show the address instead, to copy by hand
    if (!navigator.clipboard) { setState("failed"); return; }
    navigator.clipboard.writeText(personalInfo.email).then(() => setState("copied"), () => setState("failed"));
  };

  return (
    <button onClick={copy} className={className}>
      {state === "copied" ? <Check size={iconSize} aria-hidden="true" /> : <Copy size={iconSize} aria-hidden="true" />}
      <span aria-live="polite" className={state === "failed" ? "select-text" : undefined}>
        {state === "copied" ? "Email copié" : state === "failed" ? personalInfo.email : "Copier l'email"}
      </span>
    </button>
  );
}
