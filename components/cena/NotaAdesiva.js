"use client";

import { useState } from "react";
import { Text } from "@react-three/drei";

// Um post-it na mesa, deitado (rotacionado -90° em X pra ficar plano sobre
// o tampo) com uma leve inclinação em Z pra parecer largado ali, não
// alinhado com régua. Clicar abre o painel de contato.
export default function NotaAdesiva({ posicao, aoAbrirContato }) {
  const [hover, setHover] = useState(false);

  return (
    <group
      position={posicao}
      rotation={[-Math.PI / 2, 0, 0.08]}
      onClick={(evento) => {
        evento.stopPropagation();
        aoAbrirContato();
      }}
      onPointerOver={(evento) => {
        evento.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh>
        <planeGeometry args={[0.14, 0.14]} />
        <meshStandardMaterial
          color="#f3c6de"
          emissive="#ff6ec7"
          emissiveIntensity={hover ? 0.35 : 0}
        />
      </mesh>
      <Text
        position={[0, 0, 0.001]}
        fontSize={0.022}
        color="#1d1420"
        anchorX="center"
        anchorY="middle"
        maxWidth={0.12}
      >
        contato ✉
      </Text>
    </group>
  );
}
