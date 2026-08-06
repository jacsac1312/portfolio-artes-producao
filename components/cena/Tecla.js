"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";

// Uma tecla individual do teclado interativo — a unidade clicável que
// representa um projeto. O padrão de hover (lerp de escala + afundar/subir
// como uma tecla mecânica de verdade) é o mesmo usado nos painéis 3D
// antigos, só que aqui o movimento é em Y (afundar ao "apertar") em vez de
// flutuar, pra parecer uma tecla de verdade reagindo ao clique.
export default function Tecla({ projeto, posicao, cor, aoSelecionar }) {
  const grupoRef = useRef(null);
  const [hover, setHover] = useState(false);
  const [pressionada, setPressionada] = useState(false);

  useFrame(() => {
    const alvoY = pressionada ? -0.02 : hover ? 0.015 : 0;
    const grupo = grupoRef.current;
    grupo.position.y = MathUtils.lerp(grupo.position.y, posicao[1] + alvoY, 0.3);
  });

  return (
    <group
      ref={grupoRef}
      position={posicao}
      onClick={(evento) => {
        evento.stopPropagation();
        aoSelecionar(projeto);
      }}
      onPointerDown={(evento) => {
        evento.stopPropagation();
        setPressionada(true);
      }}
      onPointerUp={() => setPressionada(false)}
      onPointerOver={(evento) => {
        evento.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        setPressionada(false);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh>
        <boxGeometry args={[0.12, 0.05, 0.12]} />
        <meshStandardMaterial
          color="#1d1420"
          emissive={cor}
          emissiveIntensity={hover ? 0.9 : 0.4}
        />
      </mesh>

      <Text
        position={[0, 0.035, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.035}
        color="#f7eef5"
        anchorX="center"
        anchorY="middle"
        maxWidth={0.11}
      >
        {projeto.titulo}
      </Text>
    </group>
  );
}
