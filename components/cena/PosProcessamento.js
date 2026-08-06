"use client";

import { EffectComposer, Bloom } from "@react-three/postprocessing";

// Bloom pega qualquer pixel mais claro que `luminanceThreshold` e "vaza"
// esse brilho pros pixels vizinhos — é o que transforma uma luz colorida
// comum no efeito de neon/RGB-gamer-setup da referência. threshold baixo
// porque nossa cena é escura e as cores pastel não são super "brilhantes"
// em valor bruto — sem isso o efeito quase não aparece.
export default function PosProcessamento() {
  return (
    <EffectComposer>
      <Bloom
        intensity={0.8}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
    </EffectComposer>
  );
}
