"use client";

/* =============================================================================
   OBSERVAÇÕES DE DESENVOLVIMENTO — o recado do cliente, preso ao lugar
   -----------------------------------------------------------------------------
   Em cada quadro do painel há um campo para a gestão escrever o que quer
   mudar ALI. É um canal de desenvolvimento dentro do próprio produto, e
   existe porque o retorno costuma chegar como "aquela tela da semana, o
   quadro do meio, está estranho" — e aí metade do trabalho é descobrir de
   que quadro se falava.

   CADA OBSERVAÇÃO GUARDA O LUGAR. `local` é um identificador fixo, e
   `rotulo` é o caminho em português — "Gestão › Agenciamentos". O rótulo
   viaja junto porque é ele que faz o texto exportado ser lido por gente.

   ⚠ FICA NESTE NAVEGADOR, como todo o resto do painel. Por isso existe a
   EXPORTAÇÃO: enquanto não houver servidor, o caminho da observação até
   quem programa é o botão que copia tudo e a pessoa cola numa mensagem.
   Sem ela, o campo seria um diário que ninguém lê.
   ============================================================================= */

import { useCallback, useEffect, useState } from "react";

const CHAVE = "tridium:plataforma:observacoes";

export interface Observacao {
  /** Identificador fixo do lugar: "gestao/agenciamentos". */
  local: string;
  /** O caminho em português, para o texto exportado: "Gestão › Agenciamentos". */
  rotulo: string;
  texto: string;
  /** "AAAA-MM-DD" da última escrita. */
  em: string;
}

type Registro = Record<string, Observacao>;

function ler(): Registro {
  try {
    const cru = window.localStorage.getItem(CHAVE);
    if (!cru) return {};
    const d: unknown = JSON.parse(cru);
    return typeof d === "object" && d !== null && !Array.isArray(d)
      ? (d as Registro)
      : {};
  } catch {
    return {};
  }
}

function gravar(r: Registro) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(r));
  } catch {
    /* Aba anônima ou cota cheia: vale enquanto a aba viver. */
  }
}

/* O estado é um só para a página inteira, e não um por campo: o contador do
   painel flutuante precisa saber de todos, e um campo salvando não pode
   deixar os outros desatualizados. O `evento` avisa as cópias do gancho
   quando alguma delas grava. */
const EVENTO = "tridium:observacoes";

function avisar() {
  window.dispatchEvent(new Event(EVENTO));
}

export function useObservacoes() {
  const [registro, setRegistro] = useState<Registro>({});
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    const recarregar = () => setRegistro(ler());
    recarregar();
    setPronto(true);

    window.addEventListener(EVENTO, recarregar);
    /* `storage` dispara quando outra ABA do mesmo site grava. Útil quando a
       gestão deixa o treinamento aberto numa aba e a gestão noutra. */
    window.addEventListener("storage", recarregar);
    return () => {
      window.removeEventListener(EVENTO, recarregar);
      window.removeEventListener("storage", recarregar);
    };
  }, []);

  const observacao = useCallback(
    (local: string): Observacao | undefined => registro[local],
    [registro]
  );

  const anotar = useCallback(
    (local: string, rotulo: string, texto: string) => {
      const atual = ler();
      const limpo = texto.trim();
      if (limpo) {
        const hoje = new Date();
        atual[local] = {
          local,
          rotulo,
          texto: limpo,
          em: `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`,
        };
      } else {
        /* Texto apagado remove a observação: campo em branco não é recado. */
        delete atual[local];
      }
      gravar(atual);
      setRegistro(atual);
      avisar();
    },
    []
  );

  const todas = Object.values(registro).sort((a, b) =>
    a.rotulo.localeCompare(b.rotulo, "pt-BR")
  );

  const limpar = useCallback(() => {
    gravar({});
    setRegistro({});
    avisar();
  }, []);

  return { pronto, observacao, anotar, todas, limpar };
}

/* -----------------------------------------------------------------------------
   PARA ONDE AS OBSERVAÇÕES VÃO
   -----------------------------------------------------------------------------
   Esta é a pergunta que o campo sozinho não responde: escrevi, e agora?

   Enquanto não houver servidor, o painel não ENVIA nada — ele abre o
   WhatsApp ou o e-mail com o texto já montado, e quem aperta "enviar" é a
   pessoa. A diferença entre isso e o copiar e colar é um clique, mas é
   também a diferença entre um canal que se usa e um que se esquece.

   O DESTINO SE GUARDA UMA VEZ, aqui no navegador. Não vem escrito no código
   porque é o contato de quem desenvolve, muda de projeto para projeto, e
   número de telefone de pessoa não entra em arquivo público.
   ----------------------------------------------------------------------------- */

const CHAVE_DESTINO = "tridium:plataforma:destino-observacoes";

export interface Destino {
  tipo: "whatsapp" | "email";
  valor: string;
}

export function lerDestino(): Destino | null {
  try {
    const cru = window.localStorage.getItem(CHAVE_DESTINO);
    if (!cru) return null;
    const d: unknown = JSON.parse(cru);
    if (
      typeof d === "object" &&
      d !== null &&
      typeof (d as Destino).valor === "string" &&
      ((d as Destino).tipo === "whatsapp" || (d as Destino).tipo === "email")
    ) {
      return d as Destino;
    }
    return null;
  } catch {
    return null;
  }
}

export function gravarDestino(d: Destino | null) {
  try {
    if (d) window.localStorage.setItem(CHAVE_DESTINO, JSON.stringify(d));
    else window.localStorage.removeItem(CHAVE_DESTINO);
  } catch {
    /* Vale enquanto a aba viver. */
  }
}

/** O endereço que abre a conversa ou o e-mail com o texto já dentro.
 *
 *  ⚠ O WHATSAPP TEM LIMITE DE ENDEREÇO. Texto muito longo é cortado pelo
 *  navegador sem avisar, e a pessoa manda metade do recado achando que
 *  mandou tudo. Acima de 1.500 caracteres a tela passa a recomendar o
 *  e-mail, que não tem esse teto na prática. */
export function enderecoDoEnvio(destino: Destino, texto: string): string {
  if (destino.tipo === "whatsapp") {
    const digitos = destino.valor.replace(/\D/g, "");
    const numero = digitos.startsWith("55") ? digitos : `55${digitos}`;
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  }
  const assunto = encodeURIComponent(
    "Observações de desenvolvimento — painel do corretor"
  );
  return `mailto:${destino.valor}?subject=${assunto}&body=${encodeURIComponent(texto)}`;
}

/** Acima disto o endereço do WhatsApp fica longo demais e corre risco de
    ser cortado pelo navegador. */
export const LIMITE_DO_WHATSAPP = 1500;

/** O texto para colar numa mensagem. É o caminho da observação até quem
    programa enquanto não houver servidor. */
export function textoDasObservacoes(lista: readonly Observacao[]): string {
  if (lista.length === 0) return "";

  const linhas: string[] = [
    "Observações de desenvolvimento — painel do corretor",
    new Date().toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }),
    "",
  ];

  for (const o of lista) {
    linhas.push(`• ${o.rotulo}`);
    /* O texto entra indentado e com as quebras preservadas: observação de
       três parágrafos colada numa linha só vira ilegível no WhatsApp. */
    for (const linha of o.texto.split("\n")) linhas.push(`  ${linha}`);
    linhas.push("");
  }

  return linhas.join("\n").trimEnd();
}
