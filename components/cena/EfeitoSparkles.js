"use client";

import { Sparkles } from "@react-three/drei";

// <Sparkles> do drei já resolve o "mundo pixel rosa com brilhinhos" das
// imagens de referência: um sistema de partículas prontas que piscam
// aleatoriamente. `scale` define o volume (uma caixa invisível) onde elas
// aparecem — centralizado perto da mesa/teclado (posicao) e num volume
// menor (scale) do que antes, já que a câmera agora fica bem mais próxima
// da cena (vista de cima do teclado, não mais um anel grande).
export default function EfeitoSparkles() {
  return (
    <Sparkles
      position={[0, 0.9, 0.15]}
      count={50}
      scale={2.2}
      size={2.5}
      speed={0.3}
      color="#f3c6de"
      opacity={0.8}
    />
  );
}
