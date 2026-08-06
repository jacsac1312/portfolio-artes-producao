"use client";

import { Sparkles } from "@react-three/drei";

// <Sparkles> do drei já resolve o "mundo pixel rosa com brilhinhos" das
// imagens de referência: um sistema de partículas prontas que piscam
// aleatoriamente. `scale` define o volume (uma caixa invisível) onde elas
// aparecem ao redor da origem da cena.
export default function EfeitoSparkles() {
  return (
    <Sparkles
      count={80}
      scale={6}
      size={2.5}
      speed={0.3}
      color="#f3c6de"
      opacity={0.8}
    />
  );
}
