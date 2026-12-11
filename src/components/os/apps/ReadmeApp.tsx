"use client";

import { personalInfo } from "@/data/portfolio";
import { useOpenApp, useOpenProject } from "@/components/os/OpenAppContext";

/** "Lisez-moi.txt" on the desktop: a plain how-to for visitors in a hurry or new to macOS. */
export function ReadmeApp() {
  const openApp = useOpenApp();
  const openProject = useOpenProject();
  const link = "text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8]";

  return (
    <div className="h-full overflow-y-auto win-scroll bg-[#FBFBF8] text-[#1F1F24] px-6 py-5 text-[14px] leading-relaxed">
      <p className="font-bold text-[16px] mb-3">Bonjour 👋</p>
      <p className="mb-3">
        Pressé ? <strong>Tout l&apos;essentiel est dans la fenêtre « {personalInfo.name} »</strong> ouverte au démarrage :
        mon profil, mon parcours et mes projets principaux.
      </p>
      <ul className="space-y-1.5 mb-4">
        <li>📄 Mon CV : <a href="/CV.pdf" target="_blank" rel="noopener noreferrer" className={link}>le télécharger en PDF</a></li>
        <li>✉️ Me contacter : <a href={`mailto:${personalInfo.email}`} className={link}>{personalInfo.email}</a> ou <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a></li>
        <li>📁 Tous mes projets : <button onClick={() => openProject(null)} className={link}>ouvrir le dossier Projets</button></li>
        <li>🗒️ Mon parcours détaillé : <button onClick={() => openApp("parcours")} className={link}>ouvrir le dossier Parcours</button></li>
      </ul>
      <p className="mb-4 text-[#4B4B55]">
        Ce site imite le bureau d&apos;un Mac : les dossiers à droite et les icônes du dock en bas ouvrent chacun une fenêtre.
        Les fenêtres se déplacent par leur barre de titre et se ferment avec le rond rouge.
      </p>
      <p className="font-semibold text-[#15803D]">
        ● {personalInfo.availability} — {personalInfo.contract} — {personalInfo.location}, {personalInfo.remote.toLowerCase()}
      </p>
    </div>
  );
}
