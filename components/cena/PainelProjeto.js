"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import ImagemProjeto from "./ImagemProjeto";

const COR_BORDA = "#c9b6e4"; // mesmo tom de --cor-roxo-pastel (globals.css)
const COR_BORDA_HOVER = "#ff6ec7"; // mesmo tom de --cor-rosa-neon

// Um painel = moldura + imagem (placeholder por enquanto) + título, boiando
// num ponto da cena. `posicao`/`rotacaoY` vêm prontos da Galeria (Fase 5),
// que calcula o layout circular; este componente só cuida da aparência e
// da interação (hover/click) de um painel individual.
export default function PainelProjeto({ projeto, posicao, rotacaoY, aoSelecionar }) {
  const grupoRef = useRef(null);
  const [hover, setHover] = useState(false);

  const largura = 1.6;
  const altura = 1.2;

  // useFrame roda a cada quadro: em vez de saltar direto pro tamanho/altura
  // "hover", usamos MathUtils.lerp (interpolação linear) pra suavizar a
  // transição — é a mesma ideia de uma transição CSS, só que calculada
  // manualmente a cada frame. O terceiro argumento (0.15) é "quanto do
  // caminho restante andar por quadro": mais perto de 1 = mais rápido/seco,
  // mais perto de 0 = mais lento/suave.
  //
  // position.y aqui assume que todos os painéis nascem na mesma altura
  // (a Galeria os posiciona num anel plano) — por isso é seguro lerpar o
  // valor absoluto em vez de somar um deslocamento relativo à base.
  useFrame(() => {
    const escalaAlvo = hover ? 1.08 : 1;
    const alturaFlutuacao = hover ? 0.08 : 0;
    const grupo = grupoRef.current;

    const novaEscala = MathUtils.lerp(grupo.scale.x, escalaAlvo, 0.15);
    grupo.scale.setScalar(novaEscala);
    grupo.position.y = MathUtils.lerp(grupo.position.y, alturaFlutuacao, 0.15);
  });

  return (
    <group
      ref={grupoRef}
      position={posicao}
      rotation-y={rotacaoY}
      onClick={(evento) => {
        evento.stopPropagation();
        aoSelecionar(projeto);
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
      {/* moldura: um plano levemente maior atrás da imagem, funcionando
          como borda — troca de cor (lilás -> rosa neon) no hover, reforçado
          pelo Bloom do PosProcessamento */}
      <mesh position-z={-0.02}>
        <planeGeometry args={[largura + 0.12, altura + 0.12]} />
        <meshStandardMaterial
          color="#1d1420"
          emissive={hover ? COR_BORDA_HOVER : COR_BORDA}
          emissiveIntensity={hover ? 0.6 : 0.25}
        />
      </mesh>

      <ImagemProjeto src={projeto.imagens[0].src} largura={largura} altura={altura} />

      <Text
        position={[0, -altura / 2 - 0.18, 0]}
        fontSize={0.11}
        color="#f7eef5"
        anchorX="center"
        anchorY="middle"
        maxWidth={largura}
      >
        {projeto.titulo}
      </Text>
    </group>
  );
}
