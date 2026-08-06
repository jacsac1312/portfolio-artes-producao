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
  // O alvo da câmera mira no teclado (não no centro da mesa) — é ele que
  // domina o quadro na referência, como quem olha de cima pro próprio
  // teclado enquanto trabalha. TecladoInterativo fica em
  // [0, alturaMesa, profundidadeMesa/4] dentro de CenaMesa; como essa altura
  // só é conhecida depois que o modelo da mesa carrega (lá dentro do
  // Suspense), a câmera aqui usa uma estimativa fixa em vez desse valor
  // exato — pode precisar de um ajuste fino depois de ver no navegador.
  const ALVO = [0, 0.78, 0.15];

  return (
    <Canvas camera={{ position: [0, ALVO[1] + 1.3, ALVO[2] + 0.35], fov: 50 }}>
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
          do alvo, scroll = zoom. min/maxPolarAngle é o que trava a câmera
          numa faixa "de cima olhando pra baixo" — polarAngle 0 seria
          exatamente de cima (perpendicular ao teclado), Math.PI/2 seria de
          lado (altura dos olhos). Limitar entre os dois mantém a composição
          parecida com a referência mesmo depois de arrastar. min/maxDistance
          controlam o zoom, também mais próximos agora que o foco é o
          teclado, não a mesa inteira. `enabled={interativa}` mantém a
          câmera fixa enquanto o portal de entrada ainda está na tela. */}
      <OrbitControls
        enabled={interativa}
        enablePan={false}
        target={ALVO}
        minDistance={0.9}
        maxDistance={2.6}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2.6}
      />

      <PosProcessamento />
    </Canvas>
  );
}
