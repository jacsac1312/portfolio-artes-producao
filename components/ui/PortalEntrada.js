"use client";

import styles from "./PortalEntrada.module.css";

// Portal de entrada: fica por cima da cena (já visível e girando atrás)
// até o clique liberar a navegação de verdade — mesmo fluxo do site de
// referência (portfolio-zxc.com), que só ativa os controles depois de um
// gesto explícito do usuário.
export default function PortalEntrada({ aoEntrar }) {
  return (
    <div className={styles.portal}>
      <p className={styles.rotulo}>// portfolio.jsx</p>
      <h1 className={styles.titulo}>Jacques Cruz</h1>
      <p className={styles.tagline}>design gráfico · editorial · ilustração</p>

      <button className={styles.botao} onClick={aoEntrar}>
        Entrar no portfólio
      </button>

      <div className={styles.instrucoes}>
        <p>arraste — girar</p>
        <p>scroll — zoom</p>
      </div>
    </div>
  );
}
