// Abertura + catálogo. A barra de filtros segue o padrão "Ecommerce Category
// Page" do 21st.dev (chips com contagem, busca, ordenação, estado vazio).
import { useMemo, useState } from "react";
import CartaoProduto from "./CartaoProduto.jsx";
import DesenhoProduto from "./DesenhoProduto.jsx";
import { formatarMoeda } from "../servicos/carrinho.js";

const ordens = {
  padrao: { rotulo: "Ordem da casa", fn: (a, b) => a.id - b.id },
  menor: { rotulo: "Menor preço", fn: (a, b) => a.preco_centavos - b.preco_centavos },
  maior: { rotulo: "Maior preço", fn: (a, b) => b.preco_centavos - a.preco_centavos },
  nome: { rotulo: "Nome, A–Z", fn: (a, b) => a.nome.localeCompare(b.nome, "pt-BR") },
};

export default function Vitrine({ produtos, categorias, carregando, erro, aoRecarregar, aoAdicionar, aoDetalhar }) {
  const [categoria, setCategoria] = useState("todas");
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState("padrao");
  const [soDisponiveis, setSoDisponiveis] = useState(false);

  const contagem = useMemo(() => {
    const mapa = {};
    produtos.forEach((p) => (mapa[p.categoria_id] = (mapa[p.categoria_id] || 0) + 1));
    return mapa;
  }, [produtos]);

  const visiveis = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    return produtos
      .filter((p) => categoria === "todas" || p.categoria_id === categoria)
      .filter((p) => !soDisponiveis || p.estoque > 0)
      .filter((p) => !termo || `${p.nome} ${p.descricao} ${p.categoria}`.toLocaleLowerCase("pt-BR").includes(termo))
      .sort(ordens[ordem].fn);
  }, [produtos, categoria, busca, ordem, soDisponiveis]);

  const destaque = produtos.find((p) => p.id === 1) || produtos[0];

  function limpar() {
    setBusca("");
    setCategoria("todas");
    setSoDisponiveis(false);
  }

  return (
    <main id="topo">
      <section className="abertura moldura">
        <div className="abertura-texto">
          <p className="sobrelinha">Catálogo de verão · {produtos.length || "—"} peças</p>
          <h1>
            Coisas boas para a mesa <em>onde você passa o dia.</em>
          </h1>
          <p className="abertura-lead">
            Fones, teclados, luz e cabos escolhidos pela duração, não pela moda. Poucas peças, bem descritas e com
            estoque de verdade, puxado direto do banco.
          </p>
          <div className="abertura-acoes">
            <a className="botao botao-cheio" href="#catalogo">Ver o catálogo</a>
            <a className="link-sublinhado" href="#sobre">Como escolhemos</a>
          </div>
        </div>

        {destaque && (
          <figure className="abertura-figura" style={{ "--cor": destaque.cor }}>
            <button className="abertura-poco" onClick={() => aoDetalhar(destaque)} aria-label={`Ver ${destaque.nome}`}>
              <DesenhoProduto tipo={destaque.desenho} cor={destaque.cor} titulo={destaque.nome} />
            </button>
            <figcaption>
              <span>Nº 01 — {destaque.nome}</span>
              <span className="mono">{formatarMoeda(destaque.preco_centavos)}</span>
            </figcaption>
          </figure>
        )}
      </section>

      <section id="catalogo" className="catalogo moldura" aria-labelledby="titulo-catalogo">
        <div className="catalogo-topo">
          <h2 id="titulo-catalogo">Catálogo</h2>
          <p className="mono suave">{carregando ? "carregando…" : `${visiveis.length} de ${produtos.length} itens`}</p>
        </div>

        <div className="ferramentas">
          <div className="chips" aria-label="Categorias">
            <button aria-pressed={categoria === "todas"} className="chip" onClick={() => setCategoria("todas")}>
              Tudo <span>{produtos.length}</span>
            </button>
            {categorias.map((c) => (
              <button key={c.id} aria-pressed={categoria === c.id} className="chip" onClick={() => setCategoria(c.id)}>
                {c.nome} <span>{contagem[c.id] || 0}</span>
              </button>
            ))}
          </div>

          <div className="filtros">
            <label className="campo-busca">
              <span className="sr">Buscar produto</span>
              <input
                type="search"
                placeholder="Buscar: fone, usb-c, alumínio…"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </label>
            <label className="alternar">
              <input type="checkbox" checked={soDisponiveis} onChange={(e) => setSoDisponiveis(e.target.checked)} />
              Só disponíveis
            </label>
            <label className="seletor">
              <span className="sr">Ordenar</span>
              <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
                {Object.entries(ordens).map(([chave, o]) => (
                  <option key={chave} value={chave}>{o.rotulo}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {erro && (
          <div className="aviso" role="alert">
            <strong>A vitrine não carregou.</strong>
            <p>{erro}</p>
            <button className="botao" onClick={aoRecarregar}>Tentar de novo</button>
          </div>
        )}

        {carregando && !erro && (
          <div className="grade">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="cartao esqueleto" aria-hidden="true">
                <div className="cartao-poco" />
                <div className="linha" />
                <div className="linha curta" />
              </div>
            ))}
          </div>
        )}

        {!carregando && !erro && visiveis.length === 0 && (
          <div className="vazio">
            <p>Nenhuma peça bate com esse filtro.</p>
            <button className="link-sublinhado" onClick={limpar}>Limpar filtros</button>
          </div>
        )}

        {!carregando && !erro && visiveis.length > 0 && (
          <div className="grade">
            {visiveis.map((p) => (
              <CartaoProduto
                key={p.id}
                produto={p}
                numero={p.id}
                aoAdicionar={aoAdicionar}
                aoDetalhar={aoDetalhar}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
