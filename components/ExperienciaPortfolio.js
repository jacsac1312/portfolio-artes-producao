"use client";

import { useCallback, useState } from "react";
import Cena3D from "./cena/Cena3D";
import TelaCarregamento from "./ui/TelaCarregamento";
import PortalEntrada from "./ui/PortalEntrada";

// Componente "maestro": decide o que mostrar por cima da cena 3D com base
// em duas perguntas — (1) terminou de carregar? (2) o usuário já clicou
// pra entrar? A cena em si fica sempre montada (por isso o cubo já aparece
// girando atrás do portal), só os controles de câmera ficam bloqueados até
// `entrou` virar true.
export default function ExperienciaPortfolio() {
  const [carregado, setCarregado] = useState(false);
  const [entrou, setEntrou] = useState(false);

  const aoCompletarCarregamento = useCallback(() => setCarregado(true), []);
  const aoEntrar = useCallback(() => setEntrou(true), []);

  return (
    <>
      <Cena3D interativa={entrou} />

      {!carregado && (
        <TelaCarregamento aoCompletar={aoCompletarCarregamento} />
      )}
      {carregado && !entrou && <PortalEntrada aoEntrar={aoEntrar} />}
    </>
  );
}
