"use client";
// "use client" é obrigatório aqui: o <Canvas> do react-three-fiber cria um
// contexto WebGL e usa hooks (useFrame, useRef) que só existem no navegador.
// Sem essa diretiva, o Next.js tentaria renderizar isso no servidor e quebraria.

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Iluminacao from "./Iluminacao";
import EfeitoSparkles from "./EfeitoSparkles";
import PosProcessamento from "./PosProcessamento";

// Objeto de teste: um cubo que gira sozinho, só pra confirmar que a cena
// está viva (luz chegando nele, câmera enxergando, loop de animação rodando)
// antes de trocarmos por conteúdo real nas próximas fases.
function CuboTeste() {
  const meshRef = useRef(null);

  // useFrame roda uma vez por frame (o "loop de renderização" do Three.js).
  // `delta` é o tempo (em segundos) desde o frame anterior — multiplicar por
  // ele em vez de somar um valor fixo garante que a rotação tenha a mesma
  // velocidade percebida independente do FPS do dispositivo.
  useFrame((_estado, delta) => {
    meshRef.current.rotation.x += delta * 0.3;
    meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh ref={meshRef}>
      {/* geometria = a forma; material = como a superfície reage à luz.
          emissive dá um brilho próprio à superfície, independente das luzes
          da cena — é o que o Bloom (em PosProcessamento) usa pra criar o
          efeito neon, senão a cor pastel sozinha não é "clara" o suficiente. */}
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial
        color="#c9b6e4"
        emissive="#ff6ec7"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

export default function Cena3D({ interativa = true }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <Iluminacao />
      <CuboTeste />
      <EfeitoSparkles />

      {/* OrbitControls liga o mouse à câmera: arrastar = rotacionar ao redor
          do alvo, scroll = zoom. É a base do controle "arrastar/zoom" do
          site de referência. min/maxDistance evitam que o zoom vá longe
          demais ou atravesse o objeto. Pan desligado por enquanto — decidimos
          se ativa quando a cena tiver mais de um objeto pra navegar.
          `enabled={interativa}` mantém a câmera fixa enquanto o portal de
          entrada ainda está na tela, pra não competir com o clique no botão. */}
      <OrbitControls
        enabled={interativa}
        enablePan={false}
        minDistance={2}
        maxDistance={10}
      />

      <PosProcessamento />
    </Canvas>
  );
}
