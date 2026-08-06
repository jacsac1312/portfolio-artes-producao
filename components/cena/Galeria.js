"use client";

import { projetos } from "@/data/projetos";
import PainelProjeto from "./PainelProjeto";

const RAIO = 4.5;

// Distribui os projetos num círculo ao redor da origem, todos virados pra
// fora — como quadros pendurados na parede externa de uma sala redonda.
// Quem orbita a câmera "por fora" do anel vê cada painel de frente ao
// passar por ele.
//
// A posição de um painel no ângulo `angulo` é (cos(angulo)*raio, 0,
// sin(angulo)*raio). A normal padrão de um plano no Three.js aponta pra
// +Z; girar essa normal em `Math.PI / 2 - angulo` no eixo Y é o que faz
// ela apontar pra fora do círculo, exatamente na mesma direção da posição.
function calcularTransformacao(indice, total) {
  const angulo = (indice / total) * Math.PI * 2;
  const x = Math.cos(angulo) * RAIO;
  const z = Math.sin(angulo) * RAIO;
  const rotacaoY = Math.PI / 2 - angulo;
  return { posicao: [x, 0, z], rotacaoY };
}

export default function Galeria({ aoSelecionarProjeto }) {
  return (
    <>
      {projetos.map((projeto, indice) => {
        const { posicao, rotacaoY } = calcularTransformacao(indice, projetos.length);
        return (
          <PainelProjeto
            key={projeto.slug}
            projeto={projeto}
            posicao={posicao}
            rotacaoY={rotacaoY}
            aoSelecionar={aoSelecionarProjeto}
          />
        );
      })}
    </>
  );
}
