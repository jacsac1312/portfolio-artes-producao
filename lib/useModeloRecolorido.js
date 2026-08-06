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
// 2. Os modelos desse kit não têm a origem centralizada — medindo os .glb
//    direto (fora do navegador, lendo o min/max de cada accessor de
//    posição), a mesa por exemplo vai de x=[-0.01, 0.72] e z=[-0.38, 0.18]:
//    a origem fica num canto, não no centro. Cada peça do kit usa uma
//    convenção diferente, então em vez de "adivinhar" um deslocamento pra
//    cada uma, calculamos a caixa envolvente (Box3) e reposicionamos TODAS
//    do mesmo jeito: centralizadas em X/Z e apoiadas em y=0. Isso faz o
//    resto do código (em CenaMesa.js) poder tratar qualquer modelo como se
//    sua origem já estivesse no centro da base, sem precisar saber a
//    convenção original de cada arquivo.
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

    const centro = new Vector3();
    caixa.getCenter(centro);
    cena.position.x -= centro.x;
    cena.position.z -= centro.z;
    cena.position.y -= caixa.min.y;

    return { cena, tamanho };
  }, [scene, cor, rugosidade]);
}
