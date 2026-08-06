"use client";
// "use client" é obrigatório aqui: o <Canvas> do react-three-fiber cria um
// contexto WebGL e usa hooks (useFrame, useRef) que só existem no navegador.
// Sem essa diretiva, o Next.js tentaria renderizar isso no servidor e quebraria.

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Iluminacao from "./Iluminacao";
import EfeitoSparkles from "./EfeitoSparkles";
import PosProcessamento from "./PosProcessamento";
import Galeria from "./Galeria";

export default function Cena3D({ interativa = true, aoSelecionarProjeto }) {
  return (
    <Canvas camera={{ position: [0, 1.2, 9], fov: 55 }}>
      <Iluminacao />
      <EfeitoSparkles />

      {/* Suspense é necessário porque useTexture (dentro de ImagemProjeto)
          "suspende" o componente enquanto a imagem carrega — sem essa
          borda, o React não saberia o que mostrar nesse meio-tempo.
          fallback={null} está OK aqui: a TelaCarregamento (fora do Canvas)
          já cobre a tela inteira enquanto isso acontece. */}
      <Suspense fallback={null}>
        <Galeria aoSelecionarProjeto={aoSelecionarProjeto} />
      </Suspense>

      {/* OrbitControls liga o mouse à câmera: arrastar = rotacionar ao redor
          do alvo, scroll = zoom. É a base do controle "arrastar/zoom" do
          site de referência. min/maxDistance evitam que o zoom vá longe
          demais (perde os painéis de vista) ou perto demais (atravessa o
          anel). `enabled={interativa}` mantém a câmera fixa enquanto o
          portal de entrada ainda está na tela, pra não competir com o
          clique no botão. */}
      <OrbitControls
        enabled={interativa}
        enablePan={false}
        minDistance={3}
        maxDistance={14}
      />

      <PosProcessamento />
    </Canvas>
  );
}
