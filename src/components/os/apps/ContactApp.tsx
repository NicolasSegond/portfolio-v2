"use client";

import { personalInfo } from "@/data/portfolio";
import { Send, Phone, Video, Info, Paperclip, Smile, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { useState } from "react";
import { useContainerWidth } from "@/components/os/useContainerWidth";
import Image from "next/image";
import { CopyEmailButton } from "@/components/os/CopyEmailButton";

export function ContactApp() {
  const [sent, setSent] = useState(false);
  const { ref: containerRef, compact } = useContainerWidth();

  return (
    <div ref={containerRef} className="h-full flex">
      {/* iMessage sidebar — hidden when compact */}
      {!compact && <div className="w-[220px] shrink-0 bg-[#1a1a28] border-r border-white/[0.06] flex flex-col">
        {/* Search */}
        <div className="p-2 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 bg-white/[0.05] rounded-lg px-3 py-[5px]">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><circle cx="6.5" cy="6.5" r="5" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/><path d="M10.5 10.5L14.5 14.5" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <span className="text-[12px] text-white/50">Rechercher</span>
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {/* Active conversation */}
          <div className="flex items-center gap-3 px-3 py-3 bg-[#3B82F6]/15 border-l-2 border-[#3B82F6]">
            <div className="relative shrink-0">
              <Image src={personalInfo.photo} alt="" width={40} height={40} className="rounded-full w-10 h-10 object-cover" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-[#1a1a28]" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-white truncate">Nicolas Segond</p>
              <p className="text-[11px] text-white/55 truncate">Ouvert aux opportunités...</p>
            </div>
            <span className="text-[10px] text-white/50 shrink-0">Maint.</span>
          </div>

          {/* Links as "contacts" */}
          <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 px-3 py-3 hover:bg-white/[0.03] transition-colors">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
              <span className="text-lg">✉️</span>
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-white/70">Email direct</p>
              <p className="text-[11px] text-white/50 truncate">{personalInfo.email}</p>
            </div>
          </a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-3 hover:bg-white/[0.03] transition-colors">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-white/60">
              <GitHubIcon size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-white/70">GitHub</p>
              <p className="text-[11px] text-white/50">NicolasSegond</p>
            </div>
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-3 hover:bg-white/[0.03] transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#0284C7]/20 flex items-center justify-center shrink-0 text-[#0284C7]">
              <LinkedInIcon size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-white/70">LinkedIn</p>
              <p className="text-[11px] text-white/50">nicolassegond</p>
            </div>
          </a>
        </div>
      </div>}

      {/* Chat area */}
      <div className="flex-1 flex flex-col bg-[#1e1e2e]">
        {/* Chat header — iMessage style */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#28283c]/50 border-b border-white/[0.06] shrink-0">
          <div className="flex items-center gap-3">
            <Image src={personalInfo.photo} alt="" width={28} height={28} className="rounded-full w-7 h-7 object-cover" />
            <div>
              <h1 className="text-[13px] font-semibold text-white/80"><span className="sr-only">Contacter </span>Nicolas Segond</h1>
              <p className="text-[10px] text-[#22C55E]">En ligne</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span aria-hidden="true" className="p-2 rounded-md text-white/20"><Phone size={14} /></span>
            <span aria-hidden="true" className="p-2 rounded-md text-white/20"><Video size={14} /></span>
            <span aria-hidden="true" className="p-2 rounded-md text-white/20"><Info size={14} /></span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto win-scroll p-5 space-y-4">
          {/* The sidebar holding the direct links is hidden when compact (phones): show them here */}
          {compact && (
            <div className="grid grid-cols-3 gap-2">
              <a href={`mailto:${personalInfo.email}`} className="flex flex-col items-center gap-1 py-3 rounded-xl bg-white/[0.05] border border-white/[0.06] text-white/80 text-[12px] font-medium">
                <Mail size={18} aria-hidden="true" /> Email
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-3 rounded-xl bg-white/[0.05] border border-white/[0.06] text-[#38BDF8] text-[12px] font-medium">
                <LinkedInIcon size={18} /> LinkedIn
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 py-3 rounded-xl bg-white/[0.05] border border-white/[0.06] text-white/80 text-[12px] font-medium">
                <GitHubIcon size={18} /> GitHub
              </a>
            </div>
          )}
          {/* Date separator */}
          <div className="text-center">
            <span className="text-[10px] text-white/50 bg-white/[0.03] px-3 py-1 rounded-full">Aujourd&apos;hui</span>
          </div>

          {/* Received messages */}
          <div className="flex gap-2 max-w-[80%]">
            <Image src={personalInfo.photo} alt="" width={28} height={28} className="rounded-full w-7 h-7 object-cover shrink-0 mt-1" />
            <div className="space-y-1">
              <div className="bg-[#2a2a40] rounded-2xl rounded-tl-sm px-4 py-2.5">
                <p className="text-[13px] text-white/75 leading-relaxed">Hey ! 👋 Bienvenue sur mon portfolio.</p>
              </div>
              <div className="bg-[#2a2a40] rounded-2xl rounded-tl-sm px-4 py-2.5">
                <p className="text-[13px] text-white/75 leading-relaxed">
                  Je suis développeur fullstack chez Topo Marketing Group, où j&apos;ai d&apos;abord passé 3 ans en alternance. J&apos;ai travaillé sur une refonte applicative, une plateforme de feedback management, des Dynamic Reports, du CI/CD...
                </p>
              </div>
              <div className="bg-[#2a2a40] rounded-2xl rounded-tl-sm px-4 py-2.5">
                <p className="text-[13px] text-white/75 leading-relaxed">
                  Un projet, une opportunité, ou juste envie d&apos;échanger tech ? Envoyez-moi un message ! 🚀
                </p>
              </div>
              <p className="text-[10px] text-white/50 px-1">Lu</p>
            </div>
          </div>

          <CopyEmailButton className="ml-9 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/30 text-[#93C5FD] text-[13px] font-medium hover:bg-[#3B82F6]/25 transition-colors" />

          {/* Honest feedback: a mailto link only opens the visitor's mail client, nothing is sent from here */}
          {sent && (
            <p role="status" className="text-center text-[11px] text-white/50">
              ✉️ Ta messagerie s&apos;est ouverte — sinon écris-moi à{" "}
              <a href={`mailto:${personalInfo.email}`} className="text-[#60A5FA] hover:underline">{personalInfo.email}</a>
            </p>
          )}
        </div>

        {/* Input bar — iMessage style */}
        <div className="px-3 py-2 border-t border-white/[0.06]">
          <div className="flex items-center gap-2 bg-white/[0.04] rounded-2xl border border-white/[0.06] px-3 py-1">
            <span aria-hidden="true" className="p-1.5 text-white/20"><Paperclip size={16} /></span>
            <a
              href={`mailto:${personalInfo.email}`}
              onClick={() => setSent(true)}
              className="flex-1 text-[13px] text-white/55 py-1.5 cursor-pointer hover:text-white/75 transition-colors"
            >
              Envoyer un message...
            </a>
            <span aria-hidden="true" className="p-1.5 text-white/20"><Smile size={16} /></span>
            <a href={`mailto:${personalInfo.email}`} onClick={() => setSent(true)} aria-label="M'envoyer un email" className="p-1.5 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] transition-colors">
              <Send size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
