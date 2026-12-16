"use client";
import { useEffect, useRef } from "react";
import type { Secao } from "@/types/secao";
import { useAtraso } from "@/hooks/useAtraso";
import { animacao, painelAfiliados } from "@/lib/animacoes";
import SecaoSobre from "./SecaoSobre";
import LogoComRedes from "./LogoComRedes";
import SecaoDownloads from "./SecaoDownloads";
import PainelAfiliados from "./PainelAfiliados";

type CorpoProps = {
  secao: Secao;
  selecionar: (nome: Secao) => void;
};

export default function Corpo({ secao, selecionar }: CorpoProps) {
  const afiliados = secao === "afiliados";
  const logoSumiu = useAtraso(afiliados, 400);
  const inicio = secao === "inicio";

  const refSobre = useRef<HTMLDivElement>(null);
  const refDownloads = useRef<HTMLDivElement>(null);

  // No celular as seções ficam empilhadas: leva a tela até a que abriu.
  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const alvo =
      secao === "sobre"
        ? refSobre.current
        : secao === "downloads"
          ? refDownloads.current
          : null;
    if (!alvo) return;
    const t = setTimeout(
      () => alvo.scrollIntoView({ behavior: "smooth", block: "start" }),
      150,
    );
    return () => clearTimeout(t);
  }, [secao]);

  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-center py-4 md:py-0">
      <div
        ref={refSobre}
        className={animacao(secao === "sobre", "esquerda")}
        inert={secao !== "sobre"}
      >
        <SecaoSobre />
      </div>

      <div
        className={`flex flex-col items-center shrink-0 transition-opacity duration-300 ease-in-out ${
          afiliados ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${logoSumiu ? "hidden" : ""}`}
      >
        <LogoComRedes mostrarRedes={inicio} />

        {/* Chamada da tela inicial */}
        <div
          inert={!inicio}
          className={`w-48 md:w-64 lg:w-80 text-center overflow-hidden transition-all duration-500 ease-in-out ${
            inicio ? "max-h-72 opacity-100 mt-6" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <h1 className="font-heading text-stone-900 font-bold text-2xl md:text-3xl uppercase tracking-wide leading-tight">
            Presets gratuitos para baixo
          </h1>
          <p className="text-sm text-stone-600 mt-2">
            Timbre bom sem gastar uma fortuna.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => selecionar("downloads")}
              className="rounded-2xl px-4 py-2 bg-orange-500 text-white font-heading tracking-wide uppercase shadow hover:bg-orange-600 transform hover:-translate-y-0.5 transition"
            >
              Baixar presets
            </button>
            <button
              type="button"
              onClick={() => selecionar("afiliados")}
              className="rounded-2xl px-4 py-2 border border-stone-900 text-stone-900 font-heading tracking-wide uppercase hover:bg-stone-900 hover:text-white transform hover:-translate-y-0.5 transition"
            >
              Equipamentos
            </button>
          </div>
        </div>
      </div>

      <div
        ref={refDownloads}
        className={animacao(secao === "downloads", "direita")}
        inert={secao !== "downloads"}
      >
        <SecaoDownloads />
      </div>

      <div
        className={painelAfiliados(afiliados && logoSumiu)}
        inert={!(afiliados && logoSumiu)}
      >
        <PainelAfiliados />
      </div>
    </div>
  );
}
