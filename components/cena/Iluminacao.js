"use client";

// Três luzes compõem o clima "quarto gamer escuro": uma ambient bem fraca
// (só pra nada ficar 100% preto), e duas pointLight coloridas (rosa e roxo)
// vindas de direções opostas — o mesmo truque visual de um setup com fitas
// de LED de cores diferentes em cada canto da mesa.
//
// Nota sobre os números: a partir do Three.js r155, as luzes usam unidades
// fisicamente corretas por padrão, então intensity de pointLight precisa
// ser bem maior que "1" pra fazer diferença visível — os valores abaixo
// foram ajustados a olho pra essa cena pequena (cubo perto da câmera).
export default function Iluminacao() {
  return (
    <>
      <ambientLight intensity={0.35} color="#c9b6e4" />
      <pointLight
        position={[3, 2, 4]}
        intensity={40}
        color="#ff6ec7"
        distance={12}
        decay={2}
      />
      <pointLight
        position={[-3, -1, -3]}
        intensity={25}
        color="#9b6bff"
        distance={12}
        decay={2}
      />
    </>
  );
}
