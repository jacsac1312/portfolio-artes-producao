"use client";

import { useEffect } from "react";
import { useProgress } from "@react-three/drei";
import styles from "./TelaCarregamento.module.css";

// useProgress lê um "placar" global que o drei atualiza sozinho toda vez
// que algo dentro do <Canvas> é carregado via useLoader/useGLTF/etc (ex: as
// texturas dos projetos que vamos adicionar na Fase 5). Hoje a cena só tem
// o cubo de teste, então isso vai a 100% quase instantaneamente — mas o
// mecanismo já fica pronto pra quando houver imagens de verdade pra esperar.
export default function TelaCarregamento({ aoCompletar }) {
  const { progress } = useProgress();

  useEffect(() => {
    if (progress < 100) return;
    // pequeno atraso só pra a barra não desaparecer num piscar de olhos
    // quando não há nada pesado pra carregar
    const tempo = setTimeout(aoCompletar, 400);
    return () => clearTimeout(tempo);
  }, [progress, aoCompletar]);

  return (
    <div className={styles.tela}>
      <p className={styles.rotulo}>&gt; carregando_cena.exe</p>
      <div className={styles.barraFundo}>
        <div
          className={styles.barraPreenchida}
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className={styles.percentual}>{Math.round(progress)}%</p>
    </div>
  );
}
