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
import CenaMesa from "./CenaMesa";

export default function Cena3D({
  interativa = true,
  aoSelecionarProjeto,
  aoAbrirSobre,
  aoAbrirContato,
}) {
  return (
    <Canvas camera={{ position: [0, 1.7, 2.6], fov: 50 }}>
      <Iluminacao />
      <EfeitoSparkles />

      {/* Suspense é necessário porque useGLTF (dentro de useModeloRecolorido)
          "suspende" o componente enquanto cada modelo .glb carrega — sem essa
          borda, o React não saberia o que mostrar nesse meio-tempo.
          fallback={null} está OK aqui: a TelaCarregamento (fora do Canvas)
          já cobre a tela inteira enquanto isso acontece. */}
      <Suspense fallback={null}>
        <CenaMesa
          aoSelecionarProjeto={aoSelecionarProjeto}
          aoAbrirSobre={aoAbrirSobre}
          aoAbrirContato={aoAbrirContato}
        />
      </Suspense>

      {/* OrbitControls liga o mouse à câmera: arrastar = rotacionar ao redor
          do alvo, scroll = zoom. `target` mira a órbita na altura aproximada
          do tampo da mesa em vez do chão. min/maxDistance mantêm o
          enquadramento na mesa (nem tão perto que atravessa o monitor, nem
          tão longe que ela vira um pontinho). maxPolarAngle evita que a
          câmera desça abaixo do piso. `enabled={interativa}` mantém a
          câmera fixa enquanto o portal de entrada ainda está na tela. */}
      <OrbitControls
        enabled={interativa}
        enablePan={false}
        target={[0, 0.6, 0]}
        minDistance={1.4}
        maxDistance={5}
        maxPolarAngle={Math.PI / 2.05}
      />

      <PosProcessamento />
    </Canvas>
  );
}
