"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import styles from "./PainelInfoProjeto.module.css";

// Painel de detalhes: abre como uma gaveta vindo da direita quando um
// painel 3D é clicado. `projeto` é `null` quando nada está selecionado —
// o AnimatePresence do framer-motion é o que permite animar a SAÍDA do
// componente (o slide de volta pra fora) antes de ele sumir de vez, algo
// que um simples `{condicao && <Componente/>}` não consegue sozinho.
export default function PainelInfoProjeto({ projeto, aoFechar }) {
  // Fecha com a tecla Esc — comportamento padrão esperado de qualquer
  // painel/modal que "flutua" por cima do conteúdo.
  useEffect(() => {
    if (!projeto) return;
    function aoTeclar(evento) {
      if (evento.key === "Escape") aoFechar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [projeto, aoFechar]);

  return (
    <AnimatePresence>
      {projeto && (
        <motion.div
          className={styles.fundo}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={aoFechar}
        >
          <motion.aside
            className={styles.painel}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            /* impede que o clique dentro do painel "vaze" pro fundo e feche
               o próprio painel que acabou de ser clicado */
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              className={styles.fechar}
              onClick={aoFechar}
              aria-label="Fechar detalhes do projeto"
            >
              ×
            </button>

            <div className={styles.imagemPrincipal}>
              <Image
                src={projeto.imagens[0].src}
                alt={projeto.imagens[0].alt}
                fill
                sizes="420px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <p className={styles.categoria}>#{projeto.categoria}</p>
            <h2 className={styles.titulo}>{projeto.titulo}</h2>
            <p className={styles.tagline}>{projeto.tagline}</p>
            <p className={styles.descricao}>{projeto.descricao}</p>

            <ul className={styles.tags}>
              {projeto.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  #{tag}
                </li>
              ))}
            </ul>

            {projeto.imagens.length > 1 && (
              <div className={styles.miniaturas}>
                {projeto.imagens.slice(1).map((imagem) => (
                  <div key={imagem.src} className={styles.miniatura}>
                    <Image
                      src={imagem.src}
                      alt={imagem.alt}
                      fill
                      sizes="120px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                ))}
              </div>
            )}

            {projeto.arquivos?.length > 0 && (
              <div className={styles.arquivos}>
                {projeto.arquivos.map((arquivo) => (
                  <a
                    key={arquivo.href}
                    href={arquivo.href}
                    className={styles.arquivo}
                    download
                  >
                    ↓ {arquivo.titulo}
                  </a>
                ))}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
