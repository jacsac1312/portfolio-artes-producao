"use client";

import { projetos } from "@/data/projetos";
import Tecla from "./Tecla";

const COLUNAS = 3;
const ESPACAMENTO = 0.16;
const ESPESSURA_BASE = 0.03;

// Alterna rosa/roxo neon entre as teclas, só pra dar variedade visual —
// não é um mapeamento por categoria de projeto (com 6 projetos e 3
// categorias, uma cor por tecla ficaria mais previsível que interessante).
const CORES = ["#ff6ec7", "#9b6bff"];

// Um teclado próprio, construído com formas simples: o modelo de teclado
// do kit Kenney é uma peça única (sem teclas separadas), e a ideia aqui é
// justamente cada tecla ser meu objeto clicável independente — cada uma
// abre um projeto diferente na gaveta de detalhes.
export default function TecladoInterativo({ posicao, aoSelecionarProjeto }) {
  const linhas = Math.ceil(projetos.length / COLUNAS);

  return (
    <group position={posicao}>
      <mesh position-y={ESPESSURA_BASE / 2}>
        <boxGeometry
          args={[
            COLUNAS * ESPACAMENTO + 0.05,
            ESPESSURA_BASE,
            linhas * ESPACAMENTO + 0.05,
          ]}
        />
        <meshStandardMaterial color="#1d1420" roughness={0.5} />
      </mesh>

      {projetos.map((projeto, indice) => {
        const coluna = indice % COLUNAS;
        const linha = Math.floor(indice / COLUNAS);
        const x = (coluna - (COLUNAS - 1) / 2) * ESPACAMENTO;
        const z = (linha - (linhas - 1) / 2) * ESPACAMENTO;

        return (
          <Tecla
            key={projeto.slug}
            projeto={projeto}
            posicao={[x, ESPESSURA_BASE, z]}
            cor={CORES[indice % CORES.length]}
            aoSelecionar={aoSelecionarProjeto}
          />
        );
      })}
    </group>
  );
}
