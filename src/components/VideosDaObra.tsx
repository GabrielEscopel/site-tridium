"use client";

/* =============================================================================
   VÍDEOS DA OBRA — fileira 9:16 que rola para o lado
   -----------------------------------------------------------------------------
   Vídeo vertical curto é o formato em que obra se mostra melhor: a câmera
   acompanha o serviço de perto, e vinte segundos dizem o que uma foto parada
   não diz. Entra logo abaixo da grade de fotos, antes do texto, porque quem
   abre a página vê imagem primeiro e lê depois.

   O VÍDEO TOCA AQUI DENTRO, e não no YouTube. A pessoa que abriu esta página
   é um gerente de shopping avaliando um fornecedor; mandá-la para o YouTube é
   entregá-la a um feed de recomendações no momento em que ela estava
   interessada na obra. O clique troca a capa por um `iframe` do
   youtube-nocookie, que já começa tocando.

   POR QUE YOUTUBE E NÃO INSTAGRAM. Três motivos práticos, e nenhum é gosto:
   o Instagram barra quem não está logado, com tela de login ou "abra no app",
   e boa parte deste público abre o link no computador do trabalho; o embed de
   Reel em site de terceiro é restrito e instável, então não daria para tocar
   aqui dentro; e a miniatura do Instagram vem de CDN com link que expira,
   enquanto a do YouTube é pública e permanente.

   ENQUANTO NÃO HÁ VÍDEO, a fileira mostra quadros numerados — o mesmo
   princípio do FotoPendente: espaço marcado é honesto, e vira lista de
   produção para quem vai gravar.
   ============================================================================= */

import { useRef, useState } from "react";
import Image from "next/image";

import { MarcaTridium } from "./MarcaTridium";

export interface VideoCurto {
  /** O id do vídeo no YouTube: o trecho depois de `/shorts/` ou de `?v=`.
   *
   *  Em `https://www.youtube.com/shorts/AbC123xyz` o id é `AbC123xyz`.
   *  Guardamos o id e não a URL inteira porque dele saem três coisas: o
   *  player, a capa e o link — e URL colada inteira costuma vir com
   *  `?si=...` de rastreamento junto. */
  id: string;
  titulo: string;
  /** Uma linha dizendo que serviço aparece. Opcional. */
  legenda?: string;
  /** Capa própria, quando nenhuma das do YouTube servir.
   *
   *  Caminho de arquivo no site, como `/img/engenharia/floripa/video-02.webp`.
   *  Serve para os vídeos em que o YouTube não gera a capa vertical: a queda
   *  automática resolve, mas com recorte central de uma imagem 16:9. Um
   *  quadro tirado do próprio vídeo fica melhor. */
  capa?: string;
}

/* AS CAPAS DO YOUTUBE, em três tentativas.
 *
 * `oardefault.jpg` é a do formato ORIGINAL: vertical, no caso de Shorts. É a
 * que queremos, porque num quadro 9:16 a capa 16:9 entra com um recorte
 * central muito ampliado.
 *
 * SÓ QUE ELA NEM SEMPRE EXISTE. Conferido nos cinco primeiros vídeos desta
 * obra: três têm, dois dão 404 — e os dois são Shorts, então não é só uma
 * questão de o vídeo ser 16:9. O YouTube simplesmente não gera essa capa
 * para todos. Sem queda, esses dois quadros ficariam vazios.
 *
 * A ORDEM, do melhor ao que sempre existe:
 *   oardefault     vertical, 1080 de largura. O que queremos.
 *   maxresdefault  16:9, 1280. Recortada no quadro, mas nítida em retina.
 *   sddefault      16:9, 640.
 *   hqdefault      16:9, 480. A rede de segurança.
 *
 * OS QUATRO DEGRAUS SÃO NECESSÁRIOS, e isso foi medido: nos dois vídeos
 * sem capa vertical, `maxresdefault` e `hq720` também dão 404 e só
 * `sddefault` e `hqdefault` respondem. Sem o degrau do meio a capa desses
 * dois cairia direto para 480px, mole num card que pede 448 em retina. */
const capasPossiveis = (id: string) => [
  `https://i.ytimg.com/vi/${id}/oardefault.jpg`,
  `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  `https://i.ytimg.com/vi/${id}/sddefault.jpg`,
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
];

export function VideosDaObra({
  lista,
  vagas = 0,
  chamada,
}: {
  lista: readonly VideoCurto[];
  /** Quantos quadros vazios mostrar enquanto a lista não enche. */
  vagas?: number;
  chamada?: string;
}) {
  const trilhoRef = useRef<HTMLUListElement>(null);
  const [tocando, setTocando] = useState<string | null>(null);

  const faltam = Math.max(0, vagas - lista.length);
  if (lista.length === 0 && faltam === 0) return null;

  const rolar = (passo: number) => () => {
    const trilho = trilhoRef.current;
    if (!trilho) return;
    /* Rola a largura de um card e o espaço entre eles, para parar sempre
       alinhado com o começo do próximo — o `snap` faz o resto. */
    const card = trilho.querySelector("li");
    const largura = card ? card.getBoundingClientRect().width + 16 : 240;
    trilho.scrollBy({ left: largura * passo, behavior: "smooth" });
  };

  return (
    <div>
      {chamada && (
        <p className="t-body mb-8 max-w-[62ch] text-muted">{chamada}</p>
      )}

      <div className="relative">
        <ul
          ref={trilhoRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
        >
          {lista.map((v) => (
            <li
              key={v.id}
              className="w-[55vw] max-w-[15rem] shrink-0 snap-start sm:w-[34vw] lg:w-[14rem]"
            >
              <Quadro
                video={v}
                tocando={tocando === v.id}
                aoTocar={() => setTocando(v.id)}
              />
            </li>
          ))}

          {Array.from({ length: faltam }, (_, i) => (
            <li
              key={`vaga-${i}`}
              className="w-[55vw] max-w-[15rem] shrink-0 snap-start sm:w-[34vw] lg:w-[14rem]"
            >
              <Vaga numero={lista.length + i + 1} />
            </li>
          ))}
        </ul>

        {/* As setas são um atalho de mouse: a fileira já rola com dedo, com
            roda e com teclado. Por isso ficam no canto, discretas, e somem
            onde não há o que rolar. */}
        <div className="mt-2 flex justify-end gap-2">
          <Seta lado="esquerda" aoClicar={rolar(-1)} />
          <Seta lado="direita" aoClicar={rolar(1)} />
        </div>
      </div>
    </div>
  );
}

function Quadro({
  video,
  tocando,
  aoTocar,
}: {
  video: VideoCurto;
  tocando: boolean;
  aoTocar: () => void;
}) {
  const [tentativa, setTentativa] = useState(0);
  const candidatas = capasPossiveis(video.id);
  const capa =
    video.capa ?? candidatas[Math.min(tentativa, candidatas.length - 1)];

  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden bg-inset">
        {tocando ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={aoTocar}
            className="group/play absolute inset-0 h-full w-full cursor-pointer"
          >
            <Image
              key={capa}
              src={capa}
              alt=""
              fill
              loading="lazy"
              onError={() => setTentativa((t) => t + 1)}
              sizes="(min-width: 1024px) 14rem, (min-width: 640px) 34vw, 55vw"
              className="object-cover transition-transform duration-500 group-hover/play:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors duration-200 group-hover/play:bg-accent"
            >
              <IconePlay className="ml-0.5 h-5 w-5" />
            </span>
            <span className="sr-only">Assistir: {video.titulo}</span>
          </button>
        )}
      </div>

      <figcaption className="mt-3">
        {/* Sem `fs-*` aqui: a escala do site começa em 18px, e num card de
            14rem um título desse tamanho ocuparia três linhas. */}
        <p className="t-display-tight text-[0.9375rem] leading-snug text-ink">
          {video.titulo}
        </p>
        {video.legenda && (
          <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
            {video.legenda}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

/* O quadro vazio, com número. Mesmo princípio do FotoPendente: onde não há
   material, o site mostra um espaço marcado e diz o que falta — nunca um
   vídeo genérico de obra fazendo as vezes do nosso. */
function Vaga({ numero }: { numero: number }) {
  return (
    <figure>
      <div className="relative flex aspect-[9/16] flex-col items-center justify-center overflow-hidden border border-dashed border-line-strong bg-inset px-4 text-center">
        <div
          aria-hidden="true"
          className="blueprint pointer-events-none absolute inset-0 opacity-70"
        />
        <MarcaTridium
          className="relative h-9 w-9 opacity-25"
          titulo=""
          galoes={["currentColor", "currentColor", "currentColor"]}
          base="currentColor"
        />
        <p className="t-label relative mt-5 text-accent-texto">
          ◇ Vídeo {String(numero).padStart(2, "0")}
        </p>
        <p className="relative mt-2 font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.12em] text-faint">
          Aguardando o link
        </p>
      </div>
      <figcaption className="mt-3">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
          Vaga {String(numero).padStart(2, "0")}
        </p>
      </figcaption>
    </figure>
  );
}

function Seta({
  lado,
  aoClicar,
}: {
  lado: "esquerda" | "direita";
  aoClicar: () => void;
}) {
  return (
    <button
      type="button"
      onClick={aoClicar}
      className="grid h-9 w-9 place-items-center border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent-texto"
    >
      <span aria-hidden="true">{lado === "esquerda" ? "←" : "→"}</span>
      <span className="sr-only">
        {lado === "esquerda" ? "Vídeos anteriores" : "Próximos vídeos"}
      </span>
    </button>
  );
}

function IconePlay({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
