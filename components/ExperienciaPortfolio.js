"use client";

import { useCallback, useState } from "react";
import Cena3D from "./cena/Cena3D";
import TelaCarregamento from "./ui/TelaCarregamento";
import PortalEntrada from "./ui/PortalEntrada";
import PainelLateral from "./ui/PainelLateral";

// Componente "maestro": decide o que mostrar por cima da cena 3D com base
// em três perguntas — (1) terminou de carregar? (2) o usuário já clicou
// pra entrar? (3) algo foi selecionado na mesa (uma tecla, o monitor ou o
// post-it)? A cena em si fica sempre montada, só os controles de câmera
// ficam bloqueados até `entrou` virar true.
export default function ExperienciaPortfolio() {
  const [carregado, setCarregado] = useState(false);
  const [entrou, setEntrou] = useState(false);
  // null (nada aberto) | { tipo: "projeto", projeto } | { tipo: "sobre" } | { tipo: "contato" }
  const [painelAtivo, setPainelAtivo] = useState(null);

  const aoCompletarCarregamento = useCallback(() => setCarregado(true), []);
  const aoEntrar = useCallback(() => setEntrou(true), []);
  const aoFecharPainel = useCallback(() => setPainelAtivo(null), []);

  const aoSelecionarProjeto = useCallback(
    (projeto) => setPainelAtivo({ tipo: "projeto", projeto }),
    []
  );
  const aoAbrirSobre = useCallback(() => setPainelAtivo({ tipo: "sobre" }), []);
  const aoAbrirContato = useCallback(() => setPainelAtivo({ tipo: "contato" }), []);

  return (
    <>
      <Cena3D
        interativa={entrou}
        aoSelecionarProjeto={aoSelecionarProjeto}
        aoAbrirSobre={aoAbrirSobre}
        aoAbrirContato={aoAbrirContato}
      />

      {!carregado && (
        <TelaCarregamento aoCompletar={aoCompletarCarregamento} />
      )}
      {carregado && !entrou && <PortalEntrada aoEntrar={aoEntrar} />}

      <PainelLateral estado={painelAtivo} aoFechar={aoFecharPainel} />
    </>
  );
}
