"use client";
import Cabeca from "@/components/canal/Cabeca";
import Corpo from "@/components/canal/Corpo";
import Rodape from "@/components/canal/Rodape";
import { useState } from "react";
import type { Secao } from "@/types/secao";

export default function Canal() {
  const [secao, setSecao] = useState<Secao>("inicio");

  return (
    <div className="min-h-screen flex flex-col bg-pastel">
      <Cabeca secao={secao} selecionar={setSecao} />

      <main className="flex-1 flex items-center">
        <Corpo secao={secao} selecionar={setSecao} />
      </main>

      <Rodape />
    </div>
  );
}
