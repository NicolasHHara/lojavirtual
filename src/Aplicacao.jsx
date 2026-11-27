import { useEffect, useRef, useState } from "react";
import Cabecalho from "./componentes/Cabecalho.jsx";
import Vitrine from "./componentes/Vitrine.jsx";
import DetalheProduto from "./componentes/DetalheProduto.jsx";
import Carrinho from "./componentes/Carrinho.jsx";
import Finalizacao from "./componentes/Finalizacao.jsx";
import Rodape from "./componentes/Rodape.jsx";
import { buscarProduto, listarCategorias, listarProdutos } from "./servicos/api.js";
import { adicionarItem, alterarQuantidade, contarItens } from "./servicos/carrinho.js";

const CHAVE_SACOLA = "bancada:sacola";

function lerSacola() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_SACOLA)) || [];
  } catch {
    return [];
  }
}

export default function Aplicacao() {
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [itens, setItens] = useState(lerSacola);
  const [etapa, setEtapa] = useState("carrinho"); // carrinho | finalizacao
  const [produto, setProduto] = useState(null);
  const [carregandoFicha, setCarregandoFicha] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const gaveta = useRef(null);
  const janela = useRef(null);

  // Catálogo e categorias vêm da API. AbortController evita setState após desmontar.
  useEffect(() => {
    const controle = new AbortController();
    setCarregando(true);
    setErro("");
    Promise.all([listarProdutos(controle.signal), listarCategorias(controle.signal)])
      .then(([p, c]) => {
        setProdutos(p);
        setCategorias(c);
        // Atualiza estoque/preço dos itens guardados na sacola.
        setItens((atuais) =>
          atuais
            .map((i) => ({ ...i, produto: p.find((x) => x.id === i.produto.id) }))
            .filter((i) => i.produto && i.produto.estoque > 0)
            .map((i) => ({ ...i, quantidade: Math.min(i.quantidade, i.produto.estoque) })),
        );
      })
      .catch((e) => e.name !== "AbortError" && setErro(e.message))
      .finally(() => !controle.signal.aborted && setCarregando(false));
    return () => controle.abort();
  }, [recarga]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_SACOLA, JSON.stringify(itens));
    } catch {
      /* armazenamento indisponível: a sacola vive só na memória */
    }
  }, [itens]);

  useEffect(() => {
    if (!mensagem) return;
    const t = setTimeout(() => setMensagem(""), 2600);
    return () => clearTimeout(t);
  }, [mensagem]);

  function adicionar(p) {
    const antes = itens.find((i) => i.produto.id === p.id)?.quantidade || 0;
    const novos = adicionarItem(itens, p);
    const depois = novos.find((i) => i.produto.id === p.id)?.quantidade || 0;
    setItens(novos);
    setMensagem(depois > antes ? `${p.nome} foi para a sacola.` : `Estoque de ${p.nome} esgotado na sacola.`);
  }

  async function detalhar(p) {
    setProduto(p);
    janela.current?.showModal();
    setCarregandoFicha(true);
    try {
      setProduto(await buscarProduto(p.id));
    } catch {
      /* mantém os dados da listagem */
    } finally {
      setCarregandoFicha(false);
    }
  }

  function abrirSacola() {
    janela.current?.close();
    setEtapa("carrinho");
    gaveta.current?.showModal();
  }

  function fecharSacola() {
    gaveta.current?.close();
  }

  function concluirCompra() {
    setItens([]);
    setRecarga((n) => n + 1);
  }

  // Clique no fundo escuro fecha o <dialog>.
  const fecharNoFundo = (ref) => (e) => {
    if (e.target === ref.current) ref.current.close();
  };

  const naSacola = produto ? itens.find((i) => i.produto.id === produto.id)?.quantidade || 0 : 0;

  return (
    <>
      <Cabecalho quantidade={contarItens(itens)} aoAbrirCarrinho={abrirSacola} />

      <Vitrine
        produtos={produtos}
        categorias={categorias}
        carregando={carregando}
        erro={erro}
        aoRecarregar={() => setRecarga((n) => n + 1)}
        aoAdicionar={adicionar}
        aoDetalhar={detalhar}
      />

      <Rodape />

      <dialog ref={janela} className="janela" onClick={fecharNoFundo(janela)} onClose={() => setProduto(null)}>
        <DetalheProduto
          produto={produto}
          carregandoFicha={carregandoFicha}
          naSacola={naSacola}
          aoAdicionar={adicionar}
          aoFechar={() => janela.current?.close()}
        />
      </dialog>

      <dialog ref={gaveta} className="gaveta" onClick={fecharNoFundo(gaveta)} aria-labelledby="titulo-gaveta">
        <div className="gaveta-painel">
          <div className="gaveta-cabeca">
            <div>
              <h2 id="titulo-gaveta">{etapa === "carrinho" ? "Sua sacola" : "Finalizar pedido"}</h2>
              <ol className="etapas" aria-label="Etapas">
                <li aria-current={etapa === "carrinho" ? "step" : undefined}>Sacola</li>
                <li aria-current={etapa === "finalizacao" ? "step" : undefined}>Dados e pagamento</li>
              </ol>
            </div>
            <button className="fechar" onClick={fecharSacola} aria-label="Fechar sacola">×</button>
          </div>

          {etapa === "carrinho" ? (
            <Carrinho
              itens={itens}
              aoAlterar={(id, q) => setItens(alterarQuantidade(itens, id, q))}
              aoAvancar={() => setEtapa("finalizacao")}
              aoFechar={fecharSacola}
            />
          ) : (
            <Finalizacao
              itens={itens}
              aoConcluir={concluirCompra}
              aoVoltar={() => setEtapa("carrinho")}
              aoFechar={fecharSacola}
            />
          )}
        </div>
      </dialog>

      <div className={`aviso-flutuante ${mensagem ? "visivel" : ""}`} role="status" aria-live="polite">
        {mensagem}
      </div>
    </>
  );
}
