"use client";

/* =============================================================================
   CARROSSEL DE FOTOS — dentro de um card
   -----------------------------------------------------------------------------
   Deixa folhear as fotos sem sair da lista. Serve ao card de imóvel e ao card
   de obra do portfólio, onde as fotos mostram a evolução da obra.

   É proposital que seja pequeno e discreto: aqui a foto é apoio da decisão,
   não espetáculo.

   Diferenças em relação ao carrossel de capa:
   - não avança sozinho. Numa grade com vários cards, movimento simultâneo em
     todos vira ruído e atrapalha a leitura
   - as setas só aparecem no hover ou no foco, para não poluir a grade
   - abre sempre na foto 1, que é a mesma que aparece na capa da página
   - o clique nas setas não navega, mesmo quando o card inteiro é um link
   ============================================================================= */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconeSeta } from "./IconesImovel";

/** O mínimo que o carrossel precisa. `FotoImovel` e `FotoCase` se encaixam. */
export interface FotoCard {
  src: string;
  alt?: string;
  /** Imagem de banco no lugar da real. Mostra o selo na tela. */
  provisoria?: boolean;
  /** object-position, quando o enquadramento central corta o que importa. */
  posicao?: string;
}

export function CarrosselFotos({
  fotos,
  prioridade = false,
  className = "",
  tamanhos = "(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw",
  variante = "padrao",
  sobDemanda = false,
  href,
  rotuloDoLink,
}: {
  fotos: readonly FotoCard[];
  /** true na primeira linha da grade: carrega sem esperar o scroll. */
  prioridade?: boolean;
  className?: string;
  /** O `sizes` da imagem, que muda conforme a largura do card. */
  tamanhos?: string;
  /** "anuncio" e o desenho da carteira de imoveis: setas redondas e
      pontinhos no rodape da foto, como na imobiliaria de referencia.
      "padrao" e o do portfolio de obras: setas retas e contador 1/3. */
  variante?: "padrao" | "anuncio";
  /** Só põe no DOM a foto aberta e as já folheadas.
   *
   *  `loading="lazy"` NÃO BASTA numa página com muitos carrosséis. O
   *  navegador adia pelo scroll, não pela opacidade: quando o card entra na
   *  tela, as seis fotos dele entram na fila de download, mesmo as cinco
   *  invisíveis. Numa página com 23 cards isso é a diferença entre 1 MB e
   *  6 MB — e esta página é aberta no celular, por quem administra shopping.
   *
   *  Fica opcional porque a carteira de imóveis tem três fotos por card e
   *  ganha mais com o carregamento adiantado do que perde em peso. */
  sobDemanda?: boolean;
  /** Faz a foto inteira levar a esta página, sem quebrar as setas.
   *
   *  POR QUE AQUI DENTRO, e não um <Link> em volta do card: as setas
   *  precisam aparecer no hover, e `group/foto` mora na raiz deste
   *  componente. Uma camada irmã por cima ficaria FORA do grupo — o
   *  ponteiro estaria sobre ela, nunca sobre um descendente da raiz, e as
   *  setas não apareceriam mais. Dentro, o hover continua valendo.
   *
   *  A camada fica em z-[5] e as setas em z-10: clique em seta é seta,
   *  clique em qualquer outro ponto da foto é navegação. */
  href?: string;
  /** O que o link da foto significa, para quem usa leitor de tela. Sem
      isto a camada entra como link sem nome. */
  rotuloDoLink?: string;
}) {
  const [atual, setAtual] = useState(0);
  /* Índices que já foram abertos. Quem saiu do DOM não volta a baixar. */
  const [vistas, setVistas] = useState<readonly number[]>([0]);
  const total = fotos.length;

  if (!total) return null;

  const mover = (passo: number) => (e: React.MouseEvent) => {
    /* O card pode ser um link inteiro: sem isto, folhear abriria a página. */
    e.preventDefault();
    e.stopPropagation();
    const proxima = (atual + passo + total) % total;
    setAtual(proxima);
    if (sobDemanda && !vistas.includes(proxima)) {
      setVistas((v) => [...v, proxima]);
    }
  };

  return (
    <div className={`group/foto relative overflow-hidden bg-inset ${className}`}>
      {fotos.map((foto, i) =>
        sobDemanda && !vistas.includes(i) ? null : (
        <Image
          key={foto.src}
          src={foto.src}
          alt={i === 0 ? (foto.alt ?? "") : ""}
          fill
          priority={prioridade && i === 0}
          loading={prioridade && i === 0 ? undefined : "lazy"}
          sizes={tamanhos}
          aria-hidden={i !== atual}
          style={{ objectPosition: foto.posicao ?? "center" }}
          className={`object-cover transition-opacity duration-500 ${
            i === atual ? "opacity-100" : "opacity-0"
          }`}
        />
        )
      )}

      {href && (
        /* `tabIndex={-1}` e `aria-hidden` de propósito: quem navega por
           teclado ou leitor de tela já tem o link do título logo abaixo,
           com o nome da obra. Dois links para o mesmo lugar, um deles sem
           texto, só atrapalhariam. Esta camada é atalho de mouse. */
        <Link
          href={href}
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 z-[5]"
        >
          <span className="sr-only">{rotuloDoLink ?? "Ver a obra"}</span>
        </Link>
      )}

      {fotos[atual]?.provisoria && (
        <span className="absolute bottom-2 left-2 z-10 inline-flex items-center gap-2 border border-dashed border-white/70 bg-black/60 px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-white">
          ◇ Foto provisória
        </span>
      )}

      {total > 1 && (
        <>
          <Seta lado="esquerda" aoClicar={mover(-1)} variante={variante} />
          <Seta lado="direita" aoClicar={mover(1)} variante={variante} />

          {variante === "anuncio" ? (
            /* Pontinhos so indicam; quem navega sao as setas. Por isso nao
               sao botoes, e o leitor de tela nao ganha tres alvos a mais. */
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-2.5 z-10 flex justify-center gap-1.5"
            >
              {fotos.map((foto, i) => (
                <span
                  key={foto.src}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === atual ? "w-4 bg-white" : "w-1.5 bg-white/60"
                  }`}
                />
              ))}
            </span>
          ) : (
            <span className="absolute bottom-2 right-2 z-10 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[0.5625rem] text-white">
              {atual + 1}/{total}
            </span>
          )}
        </>
      )}
    </div>
  );
}

function Seta({
  lado,
  aoClicar,
  variante,
}: {
  lado: "esquerda" | "direita";
  aoClicar: (e: React.MouseEvent) => void;
  variante: "padrao" | "anuncio";
}) {
  const anuncio = variante === "anuncio";
  return (
    <button
      type="button"
      onClick={aoClicar}
      className={`absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center opacity-0 transition-opacity duration-200 focus-visible:opacity-100 group-hover/foto:opacity-100 ${
        anuncio
          ? "rounded-full bg-white/85 text-[color:var(--cart-titulo)] shadow-[var(--cart-sombra)] hover:bg-white"
          : "bg-black/45 text-white hover:bg-black/70"
      } ${lado === "esquerda" ? "left-2" : "right-2"}`}
    >
      {anuncio ? (
        <IconeSeta
          className={`h-4 w-4 ${lado === "esquerda" ? "rotate-180" : ""}`}
        />
      ) : (
        <span aria-hidden="true">{lado === "esquerda" ? "←" : "→"}</span>
      )}
      <span className="sr-only">
        {lado === "esquerda" ? "Foto anterior" : "Próxima foto"}
      </span>
    </button>
  );
}
