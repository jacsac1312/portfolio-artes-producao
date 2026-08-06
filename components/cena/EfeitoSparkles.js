"use client";

import { Sparkles } from "@react-three/drei";

// <Sparkles> do drei já resolve o "mundo pixel rosa com brilhinhos" das
// imagens de referência: um sistema de partículas prontas que piscam
// aleatoriamente. `scale` define o volume (uma caixa invisível) onde elas
// aparecem — centralizado perto da mesa/teclado (posicao, mesma altura real
// da mesa usada em Cena3D.js) e num volume pequeno, já que a mesa inteira
// mede menos de 1 unidade de largura.
export default function EfeitoSparkles() {
  return (
    <Sparkles
      position={[0, 0.55, 0.15]}
      count={50}
      scale={1.1}
      size={2.5}
      speed={0.3}
      color="#f3c6de"
      opacity={0.8}
    />
  );
}
