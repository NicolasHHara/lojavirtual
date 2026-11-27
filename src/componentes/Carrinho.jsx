// Corpo da gaveta lateral. Estrutura baseada no "Drawer / Shopping Cart" do
// 21st.dev (cabeçalho, lista com passo de quantidade, resumo e rodapé fixo).
import DesenhoProduto from "./DesenhoProduto.jsx";
import { calcularTotal, contarItens, formatarMoeda } from "../servicos/carrinho.js";

export default function Carrinho({ itens, aoAlterar, aoAvancar, aoFechar }) {
  const total = calcularTotal(itens);

  if (itens.length === 0) {
    return (
      <div className="gaveta-corpo gaveta-vazia">
        <p className="vazio-titulo">Sua sacola está vazia.</p>
        <p className="suave">Dá uma olhada no catálogo, tem coisa boa esperando.</p>
        <button className="botao" onClick={aoFechar}>Voltar ao catálogo</button>
      </div>
    );
  }

  return (
    <>
      <ul className="gaveta-corpo lista-itens">
        {itens.map(({ produto, quantidade }) => (
          <li key={produto.id} className="item">
            <div className="item-mini" style={{ "--cor": produto.cor }}>
              <DesenhoProduto tipo={produto.desenho} cor={produto.cor} titulo={produto.nome} />
            </div>
            <div className="item-info">
              <p className="item-nome">{produto.nome}</p>
              <p className="suave mono">{formatarMoeda(produto.preco_centavos)} / un.</p>
              <div className="passo" aria-label={`Quantidade de ${produto.nome}`}>
                <button onClick={() => aoAlterar(produto.id, quantidade - 1)} aria-label="Diminuir">−</button>
                <span>{quantidade}</span>
                <button
                  onClick={() => aoAlterar(produto.id, quantidade + 1)}
                  disabled={quantidade >= produto.estoque}
                  aria-label="Aumentar"
                >
                  +
                </button>
              </div>
            </div>
            <div className="item-dir">
              <p className="mono">{formatarMoeda(produto.preco_centavos * quantidade)}</p>
              <button className="link-sublinhado pequeno" onClick={() => aoAlterar(produto.id, 0)}>Remover</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="gaveta-rodape">
        <div className="resumo">
          <div><span>Itens</span><span className="mono">{contarItens(itens)}</span></div>
          <div><span>Frete</span><span className="mono">grátis</span></div>
          <div className="resumo-total"><span>Total estimado</span><span className="mono">{formatarMoeda(total)}</span></div>
        </div>
        <p className="nota">O valor final é recalculado pelo servidor ao criar o pedido.</p>
        <button className="botao botao-cheio botao-largo" onClick={aoAvancar}>Fechar pedido</button>
      </div>
    </>
  );
}
