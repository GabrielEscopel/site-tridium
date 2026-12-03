"use client";

/* =============================================================================
   NOTA DE DESENVOLVIMENTO — o lápis que aparece em cada quadro
   -----------------------------------------------------------------------------
   Um botão pequeno, discreto, que abre um campo para a gestão escrever o que
   quer mudar NAQUELE quadro. Dois componentes moram aqui:

     NotaDeDesenvolvimento  o lápis e o campo, um por quadro.
     PainelDeObservacoes    o botão flutuante que junta todas e copia.

   DISCRETO ATÉ TER RECADO, VISÍVEL DEPOIS. Sem observação o botão é um
   contorno fraco que não disputa atenção com o conteúdo; com observação ele
   ganha a cor de ação e o quadro passa a carregar a marca. O painel não pode
   competir com o trabalho — ele é o canal paralelo.

   O PAINEL FLUTUANTE EXISTE PORQUE O CAMPO SOZINHO NÃO BASTA. Observação
   espalhada por quinze quadros, guardada num navegador, é um diário que
   ninguém lê. O botão que copia tudo é o caminho até quem programa enquanto
   não houver servidor.
   ============================================================================= */

import { useEffect, useState } from "react";
import {
  enderecoDoEnvio,
  gravarDestino,
  LIMITE_DO_WHATSAPP,
  lerDestino,
  textoDasObservacoes,
  useObservacoes,
  type Destino,
  type Observacao,
} from "@/lib/observacoesPlataforma";
import { useDitado } from "@/lib/ditado";

export function NotaDeDesenvolvimento({
  local,
  rotulo,
}: {
  /** Identificador fixo do lugar: "gestao/agenciamentos". */
  local: string;
  /** O caminho em português, que vai no texto exportado. */
  rotulo: string;
}) {
  const { pronto, observacao, anotar } = useObservacoes();
  const [aberta, setAberta] = useState(false);
  const atual = observacao(local);
  const [texto, setTexto] = useState("");

  /* O campo só é preenchido ao abrir: enquanto fechado, o estado local não
     precisa acompanhar o que está guardado, e copiar na abertura evita
     sobrescrever o que outra aba gravou. */
  const abrir = () => {
    setTexto(atual?.texto ?? "");
    setAberta(true);
  };

  if (!pronto) return null;

  if (!aberta) {
    return (
      <button
        type="button"
        onClick={abrir}
        title={`Observação de desenvolvimento — ${rotulo}`}
        aria-label={
          atual
            ? `Editar a observação de desenvolvimento de ${rotulo}`
            : `Escrever uma observação de desenvolvimento sobre ${rotulo}`
        }
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
          atual
            ? "border-[color:var(--cart-acao)] bg-[color:var(--cart-acao)] text-[color:var(--cart-acao-ink)]"
            : "border-[color:var(--cart-campo-linha)] text-[color:var(--ink-faint)] hover:border-[color:var(--cart-titulo)] hover:text-[color:var(--cart-titulo)]"
        }`}
      >
        <IconeLapis />
      </button>
    );
  }

  return (
    <div className="w-full rounded-xl border border-[color:var(--cart-titulo)] bg-white p-3">
      <label
        htmlFor={`obs-${local}`}
        className="t-label font-bold text-[color:var(--cart-titulo)]"
      >
        O que mudar aqui
      </label>
      <p className="mt-1 text-xs text-[color:var(--ink-faint)]">{rotulo}</p>

      <textarea
        id={`obs-${local}`}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={3}
        autoFocus
        placeholder="O que está faltando, o que mudar, o que não ficou claro"
        className="mt-2 w-full resize-y rounded-lg border border-[color:var(--cart-campo-linha)] bg-[color:var(--cart-campo)] px-3 py-2 text-sm text-[color:var(--cart-preco)] placeholder:text-[color:var(--ink-faint)]"
      />

      {/* FALAR EM VEZ DE DIGITAR. É o mesmo ditado das cláusulas do módulo
          14 — a observação de desenvolvimento costuma sair enquanto a pessoa
          olha a tela e pensa em voz alta, e digitar interrompe o raciocínio.

          O texto ditado é ACRESCENTADO ao que já está escrito, nunca
          substitui: quem dita depois de digitar quer completar. */}
      <Microfone
        aoTranscrever={(frase) =>
          setTexto((atual) => (atual ? `${atual} ${frase}` : frase))
        }
      />

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={() => {
            anotar(local, rotulo, texto);
            setAberta(false);
          }}
          className="rounded-lg bg-[color:var(--cart-acao)] px-3.5 py-2 text-xs font-bold text-[color:var(--cart-acao-ink)] transition-opacity duration-200 hover:opacity-90"
        >
          Guardar
        </button>
        <button
          type="button"
          onClick={() => setAberta(false)}
          className="text-xs text-[color:var(--ink-faint)] underline underline-offset-4 transition-colors duration-200 hover:text-[color:var(--cart-preco)]"
        >
          Cancelar
        </button>
        {atual && (
          <button
            type="button"
            onClick={() => {
              anotar(local, rotulo, "");
              setAberta(false);
            }}
            className="text-xs text-[color:var(--ink-faint)] underline underline-offset-4 transition-colors duration-200 hover:text-[color:var(--cart-preco)]"
          >
            Apagar
          </button>
        )}
      </div>
    </div>
  );
}

/* O microfone, com o aviso ao lado. O aviso não é zelo excessivo: no Chrome
   o reconhecimento acontece em servidor do Google, e quem fala precisa saber
   que a voz sai da máquina. Onde a API não existe — Firefox — o bloco
   inteiro não aparece, em vez de aparecer e falhar no clique. */
function Microfone({
  aoTranscrever,
}: {
  aoTranscrever: (frase: string) => void;
}) {
  const { suportado, ouvindo, erro, alternar } = useDitado(aoTranscrever);

  if (!suportado) return null;

  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
      <button
        type="button"
        onClick={alternar}
        aria-pressed={ouvindo}
        className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
          ouvindo
            ? "border-[color:var(--cart-acao)] bg-[color:var(--cart-acao)] text-[color:var(--cart-acao-ink)]"
            : "border-[color:var(--cart-campo-linha)] text-[color:var(--cart-preco)] hover:border-[color:var(--cart-titulo)]"
        }`}
      >
        <IconeMicrofone />
        {ouvindo ? "Ouvindo — toque para parar" : "Ditar"}
      </button>

      <span className="text-[0.6875rem] leading-snug text-[color:var(--ink-faint)]">
        O que você falar é transcrito fora do computador.
      </span>

      {erro && (
        <span className="text-[0.6875rem] text-[color:var(--cart-preco)]">
          {erro}
        </span>
      )}
    </div>
  );
}

function IconeMicrofone() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v4" />
    </svg>
  );
}

function IconeLapis() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

/* =============================================================================
   O PAINEL QUE JUNTA TUDO
   ============================================================================= */

export function PainelDeObservacoes() {
  const { pronto, todas, anotar, limpar } = useObservacoes();
  const [aberto, setAberto] = useState(false);
  const [copiado, setCopiado] = useState(false);

  if (!pronto || (todas.length === 0 && !aberto)) {
    /* Sem nenhuma observação o painel não aparece: botão flutuante que não
       faz nada é só um obstáculo sobre o conteúdo. O caminho de entrada é o
       lápis do quadro, que está em toda parte. */
    return null;
  }

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoDasObservacoes(todas));
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      /* Sem permissão de área de transferência: o texto fica à vista no
         painel para a pessoa selecionar à mão. */
      setCopiado(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 print:hidden">
      {aberto ? (
        <div className="max-h-[70svh] w-[min(26rem,calc(100vw-2rem))] overflow-auto rounded-2xl border border-[color:var(--cart-card-linha)] bg-white p-4 shadow-[var(--cart-sombra-alta)]">
          <div className="flex items-baseline justify-between gap-4">
            <p className="t-label font-bold text-[color:var(--cart-titulo)]">
              Observações ({todas.length})
            </p>
            <button
              type="button"
              onClick={() => setAberto(false)}
              className="text-xs text-[color:var(--ink-faint)] underline underline-offset-4 hover:text-[color:var(--cart-preco)]"
            >
              Fechar
            </button>
          </div>

          <p className="mt-2 text-xs leading-snug text-[color:var(--ink-faint)]">
            O que você escreveu pelos quadros, reunido. Copie e mande para
            quem desenvolve — elas ficam neste navegador e não chegam sozinhas.
          </p>

          <ul className="mt-3 space-y-3">
            {todas.map((o) => (
              <ItemDeObservacao
                key={o.local}
                observacao={o}
                aoApagar={() => anotar(o.local, o.rotulo, "")}
              />
            ))}
          </ul>

          <Envio texto={textoDasObservacoes(todas)} />

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[color:var(--cart-card-linha)] pt-3">
            <button
              type="button"
              onClick={() => void copiar()}
              className="rounded-lg bg-[color:var(--cart-pilula)] px-3.5 py-2 text-xs font-bold text-[color:var(--cart-pilula-ink)] transition-opacity duration-200 hover:opacity-90"
            >
              {copiado ? "Copiado" : "Copiar todas"}
            </button>
            <button
              type="button"
              onClick={limpar}
              className="text-xs text-[color:var(--ink-faint)] underline underline-offset-4 transition-colors duration-200 hover:text-[color:var(--cart-preco)]"
            >
              Apagar todas
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAberto(true)}
          className="flex items-center gap-2 rounded-full bg-[color:var(--cart-pilula)] py-2.5 pl-3.5 pr-4 text-sm font-bold text-[color:var(--cart-pilula-ink)] shadow-[var(--cart-sombra-alta)] transition-opacity duration-200 hover:opacity-90"
        >
          <IconeLapis />
          {todas.length} {todas.length === 1 ? "observação" : "observações"}
        </button>
      )}
    </div>
  );
}

/* -----------------------------------------------------------------------------
   O ENVIO
   -----------------------------------------------------------------------------
   Onde a pergunta "e agora, para onde vai?" é respondida na própria tela.

   NÃO ENVIA SOZINHO, e a tela diz isso: abre o WhatsApp ou o e-mail com o
   texto montado e quem aperta enviar é a pessoa. Sem servidor, é o mais
   perto de um canal que dá para ter — e é um clique em vez de copiar, abrir
   o aplicativo, achar a conversa e colar.
   ----------------------------------------------------------------------------- */

function Envio({ texto }: { texto: string }) {
  const [destino, setDestino] = useState<Destino | null>(null);
  const [editando, setEditando] = useState(false);
  const [tipo, setTipo] = useState<"whatsapp" | "email">("whatsapp");
  const [valor, setValor] = useState("");

  useEffect(() => {
    const d = lerDestino();
    setDestino(d);
    if (d) {
      setTipo(d.tipo);
      setValor(d.valor);
    }
  }, []);

  const salvar = () => {
    const limpo = valor.trim();
    const novo = limpo ? { tipo, valor: limpo } : null;
    gravarDestino(novo);
    setDestino(novo);
    setEditando(false);
  };

  const longoDemais =
    destino?.tipo === "whatsapp" && texto.length > LIMITE_DO_WHATSAPP;

  if (!destino || editando) {
    return (
      <div className="mt-4 rounded-xl border border-dashed border-[color:var(--cart-campo-linha)] p-3">
        <p className="t-label font-bold text-[color:var(--cart-titulo)]">
          Mandar para
        </p>
        <p className="mt-1 text-xs leading-snug text-[color:var(--ink-faint)]">
          O contato de quem desenvolve. Fica guardado neste navegador e você
          só preenche uma vez.
        </p>

        <div className="mt-2.5 flex flex-wrap gap-2">
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value as "whatsapp" | "email")}
            aria-label="Como mandar"
            className="rounded-lg border border-[color:var(--cart-campo-linha)] bg-[color:var(--cart-campo)] px-2.5 py-2 text-sm text-[color:var(--cart-preco)]"
          >
            <option value="whatsapp">WhatsApp</option>
            <option value="email">E-mail</option>
          </select>
          <input
            type="text"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder={
              tipo === "whatsapp" ? "(48) 9 9999-9999" : "nome@exemplo.com"
            }
            aria-label="Contato de quem desenvolve"
            className="min-w-0 flex-1 rounded-lg border border-[color:var(--cart-campo-linha)] bg-[color:var(--cart-campo)] px-3 py-2 text-sm text-[color:var(--cart-preco)] placeholder:text-[color:var(--ink-faint)]"
          />
          <button
            type="button"
            onClick={salvar}
            className="rounded-lg bg-[color:var(--cart-acao)] px-3.5 py-2 text-xs font-bold text-[color:var(--cart-acao-ink)] transition-opacity duration-200 hover:opacity-90"
          >
            Guardar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 border-t border-[color:var(--cart-card-linha)] pt-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <a
          href={enderecoDoEnvio(destino, texto)}
          target={destino.tipo === "whatsapp" ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="rounded-lg bg-[color:var(--cart-acao)] px-3.5 py-2 text-xs font-bold text-[color:var(--cart-acao-ink)] no-underline transition-opacity duration-200 hover:opacity-90"
        >
          {destino.tipo === "whatsapp"
            ? "Abrir no WhatsApp"
            : "Abrir no e-mail"}
        </a>
        <span className="text-xs text-[color:var(--ink-faint)]">
          {destino.valor}
        </span>
        <button
          type="button"
          onClick={() => setEditando(true)}
          className="text-xs text-[color:var(--ink-faint)] underline underline-offset-4 transition-colors duration-200 hover:text-[color:var(--cart-preco)]"
        >
          Trocar
        </button>
      </div>

      <p className="mt-2 text-[0.6875rem] leading-snug text-[color:var(--ink-faint)]">
        Abre a conversa com o texto já escrito. Quem aperta enviar é você —
        nada sai daqui sozinho.
      </p>

      {longoDemais && (
        <p className="mt-2 rounded-lg bg-[color:var(--cart-caixa)] px-3 py-2 text-xs leading-snug text-[color:var(--cart-ficha)]">
          <strong className="text-[color:var(--cart-preco)]">
            São muitas observações para o WhatsApp.
          </strong>{" "}
          O endereço pode ser cortado e você mandaria só metade. Use
          &ldquo;Copiar todas&rdquo; e cole na conversa, ou troque para
          e-mail.
        </p>
      )}
    </div>
  );
}

function ItemDeObservacao({
  observacao: o,
  aoApagar,
}: {
  observacao: Observacao;
  aoApagar: () => void;
}) {
  return (
    <li className="rounded-xl border border-[color:var(--cart-card-linha)] px-3 py-2.5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-bold text-[color:var(--cart-titulo)]">
          {o.rotulo}
        </p>
        <button
          type="button"
          onClick={aoApagar}
          aria-label={`Apagar a observação de ${o.rotulo}`}
          className="shrink-0 text-xs text-[color:var(--ink-faint)] underline underline-offset-4 hover:text-[color:var(--cart-preco)]"
        >
          Apagar
        </button>
      </div>
      <p className="mt-1.5 whitespace-pre-wrap text-sm leading-snug text-[color:var(--cart-ficha)]">
        {o.texto}
      </p>
    </li>
  );
}
