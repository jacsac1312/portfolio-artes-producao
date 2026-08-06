"use client";

import { useCallback, useState } from "react";
import Cena3D from "./cena/Cena3D";
import TelaCarregamento from "./ui/TelaCarregamento";
import PortalEntrada from "./ui/PortalEntrada";
import PainelInfoProjeto from "./ui/PainelInfoProjeto";

// Componente "maestro": decide o que mostrar por cima da cena 3D com base
// em três perguntas — (1) terminou de carregar? (2) o usuário já clicou
// pra entrar? (3) algum painel de projeto foi selecionado? A cena em si
// fica sempre montada (por isso a galeria já aparece girando atrás do
// portal), só os controles de câmera ficam bloqueados até `entrou` virar
// true.
export default function ExperienciaPortfolio() {
  const [carregado, setCarregado] = useState(false);
  const [entrou, setEntrou] = useState(false);
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);

  const aoCompletarCarregamento = useCallback(() => setCarregado(true), []);
  const aoEntrar = useCallback(() => setEntrou(true), []);
  const aoFecharDetalhes = useCallback(() => setProjetoSelecionado(null), []);

  return (
    <>
      <Cena3D interativa={entrou} aoSelecionarProjeto={setProjetoSelecionado} />

      {!carregado && (
        <TelaCarregamento aoCompletar={aoCompletarCarregamento} />
      )}
      {carregado && !entrou && <PortalEntrada aoEntrar={aoEntrar} />}

      <PainelInfoProjeto projeto={projetoSelecionado} aoFechar={aoFecharDetalhes} />
    </>
  );
}
