"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, MeshStandardMaterial, Vector3 } from "three";

// Os modelos da Kenney (kenney.nl, licença CC0 — ver
// public/modelos/mesa/License-kenney-furniture-kit.txt) vêm nas cores
// originais do kit. Este hook carrega um .glb, troca o material de cada
// malha por uma cor sólida da nossa paleta e "aterra" o modelo (desloca
// pra base dele encostar em y=0).
//
// Duas pegadinhas do Three.js que valem explicar:
// 1. useGLTF cacheia e REUTILIZA a mesma cena entre todo mundo que pede o
//    mesmo arquivo — sem clonar, recolorir aqui vazaria pra qualquer outro
//    lugar que carregue esse modelo.
// 2. Nem todo modelo do kit tem a origem (0,0,0) na base — calcular a caixa
//    envolvente (Box3) e usar `caixa.min.y` pra reposicionar é mais
//    confiável do que "adivinhar" um deslocamento manual pra cada peça.
export function useModeloRecolorido(caminho, cor, { rugosidade = 0.7 } = {}) {
  const { scene } = useGLTF(caminho);

  return useMemo(() => {
    const cena = scene.clone(true);

    cena.traverse((filho) => {
      if (filho.isMesh) {
        filho.material = new MeshStandardMaterial({ color: cor, roughness: rugosidade });
      }
    });

    const caixa = new Box3().setFromObject(cena);
    const tamanho = new Vector3();
    caixa.getSize(tamanho);
    cena.position.y -= caixa.min.y;

    return { cena, tamanho };
  }, [scene, cor, rugosidade]);
}
