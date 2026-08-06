"use client";

import { useTexture } from "@react-three/drei";

// useTexture (drei) é um atalho pro useLoader(TextureLoader, src) do R3F —
// carrega a imagem, integra sozinho com o placar do useProgress (por isso
// a TelaCarregamento sabe esperar essas texturas) e devolve a textura já
// pronta pra usar num material.
export default function ImagemProjeto({ src, largura = 1.6, altura = 1.2 }) {
  const textura = useTexture(src);

  return (
    <mesh>
      <planeGeometry args={[largura, altura]} />
      {/* meshBasicMaterial ignora as luzes da cena — a imagem/placeholder
          aparece com o brilho real dela, como uma tela, em vez de escurecer
          conforme o ângulo da luz rosa/roxo. */}
      <meshBasicMaterial map={textura} toneMapped={false} />
    </mesh>
  );
}
