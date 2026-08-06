"use client";

import { useModeloRecolorido } from "@/lib/useModeloRecolorido";
import TecladoInterativo from "./TecladoInterativo";
import NotaAdesiva from "./NotaAdesiva";

const PASTA = "/modelos/mesa";

// Paleta aplicada a cada peça do kit Kenney (Furniture Kit, CC0 — ver
// public/modelos/mesa/License-kenney-furniture-kit.txt).
const COR_MESA = "#3a2e42";
const COR_CADEIRA = "#c9b6e4";
const COR_MONITOR = "#1d1420";
const COR_LUMINARIA = "#f3c6de";
const COR_PLANTA = "#9b6bff";
const COR_TAPETE = "#2a1f30";
const COR_PISO = "#150f1a";

export default function CenaMesa({ aoSelecionarProjeto, aoAbrirSobre, aoAbrirContato }) {
  const mesa = useModeloRecolorido(`${PASTA}/desk.glb`, COR_MESA);
  const cadeira = useModeloRecolorido(`${PASTA}/chairDesk.glb`, COR_CADEIRA);
  const monitor = useModeloRecolorido(`${PASTA}/computerScreen.glb`, COR_MONITOR);
  const luminaria = useModeloRecolorido(`${PASTA}/lampRoundTable.glb`, COR_LUMINARIA);
  const planta = useModeloRecolorido(`${PASTA}/plantSmall1.glb`, COR_PLANTA);
  const tapete = useModeloRecolorido(`${PASTA}/rugRound.glb`, COR_TAPETE);
  const piso = useModeloRecolorido(`${PASTA}/floorFull.glb`, COR_PISO);

  // Tudo que "fica em cima" da mesa (monitor, luminária, teclado, post-it)
  // usa a altura real do modelo carregado em vez de um número fixo — assim
  // nada flutua ou afunda no tampo se o modelo mudar de tamanho.
  const larguraMesa = mesa.tamanho.x;
  const profundidadeMesa = mesa.tamanho.z;
  const alturaMesa = mesa.tamanho.y;

  return (
    <group>
      {/* piso e tapete vêm em tamanho de "peça de kit" — escalamos com base
          no próprio tamanho carregado pra cobrir uma área ao redor da mesa,
          em vez de um número fixo que só funcionaria por coincidência. */}
      <primitive
        object={piso.cena}
        scale={[3.5 / piso.tamanho.x, 1, 3.5 / piso.tamanho.z]}
      />
      <primitive
        object={tapete.cena}
        position={[0, 0.005, profundidadeMesa / 2 + 0.3]}
        scale={[1.6 / tapete.tamanho.x, 1, 1.6 / tapete.tamanho.z]}
      />

      <primitive object={mesa.cena} />

      <primitive
        object={cadeira.cena}
        position={[0, 0, profundidadeMesa / 2 + 0.45]}
        rotation-y={Math.PI}
      />

      {/* o monitor é clicável: abre o painel "Sobre" */}
      <group
        position={[0, alturaMesa, -profundidadeMesa / 4]}
        onClick={(evento) => {
          evento.stopPropagation();
          aoAbrirSobre();
        }}
        onPointerOver={(evento) => {
          evento.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <primitive object={monitor.cena} />
      </group>

      <primitive
        object={luminaria.cena}
        position={[larguraMesa / 2 - 0.15, alturaMesa, -profundidadeMesa / 4]}
      />

      <primitive
        object={planta.cena}
        position={[-(larguraMesa / 2 + 0.3), 0, 0]}
      />

      <TecladoInterativo
        posicao={[0, alturaMesa, profundidadeMesa / 4]}
        aoSelecionarProjeto={aoSelecionarProjeto}
      />

      <NotaAdesiva
        posicao={[-(larguraMesa / 4), alturaMesa, -profundidadeMesa / 4 + 0.05]}
        aoAbrirContato={aoAbrirContato}
      />
    </group>
  );
}
