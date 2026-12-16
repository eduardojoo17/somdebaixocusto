import { LINK_YOUTUBE, LINK_INSTAGRAM } from "@/lib/constantes";

const link = "hover:text-orange-400 transition-colors";

export default function Rodape() {
  return (
    <footer className="bg-stone-900 text-stone-400 text-sm px-4 py-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} Som de Baixo Custo</p>
        <div className="flex gap-4">
          <a className={link} href={LINK_YOUTUBE} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a className={link} href={LINK_INSTAGRAM} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
