"use client";

import type { Secao } from "@/types/secao";

type cabecaProps = {
  secao: Secao;
  selecionar: (nome: Secao) => void;
};

const menuTopo: { id: Secao; texto: string }[] = [
  { id: "inicio", texto: "Início" },
  { id: "sobre", texto: "Sobre" },
  { id: "downloads", texto: "Downloads" },
  { id: "afiliados", texto: "Equipamentos" },
];

export default function Cabeca({ secao, selecionar }: cabecaProps) {
  return (
    <header className="bg-stone-900 p-2 font-heading tracking-wide">
      <nav className="flex flex-row flex-wrap justify-end gap-2 text-center text-white">
        {menuTopo.map((n) => {
          const ativo = n.id === secao;
          return (
            <button
              type="button"
              key={n.id}
              onClick={() => selecionar(n.id)}
              aria-current={ativo ? "page" : undefined}
              className={`border shadow p-2 rounded-2xl transform hover:-translate-y-0.5 transition-colors duration-300 ${
                ativo
                  ? "bg-orange-500 border-orange-500"
                  : "hover:bg-orange-500 hover:border-orange-500"
              }`}
            >
              {n.texto}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
