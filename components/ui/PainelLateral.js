"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { sobre } from "@/data/sobre";
import { contato } from "@/data/contato";
import styles from "./PainelLateral.module.css";

// Gaveta lateral única, reaproveitada pelos três gatilhos da cena da mesa:
// clicar numa tecla do teclado (projeto), no monitor (sobre) ou no post-it
// (contato). `estado` é null (fechado) ou um objeto { tipo, projeto? } —
// centralizar num componente só evita ter três gavetas quase idênticas
// competindo por espaço na tela.
export default function PainelLateral({ estado, aoFechar }) {
  useEffect(() => {
    if (!estado) return;
    function aoTeclar(evento) {
      if (evento.key === "Escape") aoFechar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [estado, aoFechar]);

  return (
    <AnimatePresence>
      {estado && (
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
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              className={styles.fechar}
              onClick={aoFechar}
              aria-label="Fechar painel"
            >
              ×
            </button>

            {estado.tipo === "projeto" && (
              <ConteudoProjeto projeto={estado.projeto} />
            )}
            {estado.tipo === "sobre" && <ConteudoSobre />}
            {estado.tipo === "contato" && <ConteudoContato />}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ConteudoProjeto({ projeto }) {
  return (
    <>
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
            <a key={arquivo.href} href={arquivo.href} className={styles.arquivo} download>
              ↓ {arquivo.titulo}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function ConteudoSobre() {
  return (
    <>
      <div className={styles.retrato}>
        <Image src={sobre.retrato} alt="Retrato de Jacques Cruz" fill sizes="128px" style={{ objectFit: "cover" }} />
      </div>

      <p className={styles.categoria}>// sobre</p>
      <h2 className={styles.titulo}>Jacques Cruz</h2>

      {sobre.bioParagrafos.map((paragrafo) => (
        <p key={paragrafo} className={styles.descricao}>
          {paragrafo}
        </p>
      ))}

      <ul className={styles.tags}>
        {sobre.habilidades.map((habilidade) => (
          <li key={habilidade} className={styles.tag}>
            #{habilidade}
          </li>
        ))}
      </ul>

      <ul className={styles.tags}>
        {sobre.hobbies.map((hobby) => (
          <li key={hobby} className={styles.tag}>
            {hobby}
          </li>
        ))}
      </ul>
    </>
  );
}

function ConteudoContato() {
  return (
    <>
      <p className={styles.categoria}>// contato</p>
      <h2 className={styles.titulo}>Vamos conversar?</h2>

      <div className={styles.listaContato}>
        <a className={styles.linhaContato} href={`mailto:${contato.email}`}>
          ✉ {contato.email}
        </a>
        <a className={styles.linhaContato} href={`tel:${contato.telefone}`}>
          ☎ {contato.telefoneExibicao}
        </a>
        <p className={styles.tagline}>{contato.endereco}</p>
        {contato.redes.map((rede) => (
          <a
            key={rede.href}
            className={styles.linhaContato}
            href={rede.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            → {rede.rotulo}
          </a>
        ))}
      </div>
    </>
  );
}
