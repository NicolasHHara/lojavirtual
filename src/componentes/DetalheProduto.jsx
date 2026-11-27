import DesenhoProduto from "./DesenhoProduto.jsx";
import { formatarMoeda } from "../servicos/carrinho.js";

export default function DetalheProduto({ produto, carregandoFicha, naSacola, aoAdicionar, aoFechar }) {
  if (!produto) return null;
  const especificacoes = Object.entries(produto.especificacoes || {});
  const esgotado = produto.estoque === 0;
  const limite = naSacola >= produto.estoque;

  return (
    <div className="detalhe">
      <button className="fechar" onClick={aoFechar} aria-label="Fechar">×</button>

      <div className="detalhe-poco" style={{ "--cor": produto.cor }}>
        <span className="cartao-num">Nº {String(produto.id).padStart(2, "0")}</span>
        <DesenhoProduto tipo={produto.desenho} cor={produto.cor} titulo={produto.nome} />
      </div>

      <div className="detalhe-info">
        <p className="sobrelinha">{produto.categoria}</p>
        <h2>{produto.nome}</h2>
        <p className="detalhe-preco mono">{formatarMoeda(produto.preco_centavos)}</p>
        <p className="detalhe-desc">{produto.descricao}</p>

        <h3 className="ficha-titulo">Ficha técnica</h3>
        {carregandoFicha && especificacoes.length === 0 ? (
          <p className="suave">Carregando…</p>
        ) : (
          <dl className="ficha">
            {especificacoes.map(([chave, valor]) => (
              <div key={chave}>
                <dt>{chave}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
            <div>
              <dt>Estoque</dt>
              <dd>{esgotado ? "Esgotado" : `${produto.estoque} un.`}</dd>
            </div>
          </dl>
        )}

        <button
          className="botao botao-cheio botao-largo"
          disabled={esgotado || limite}
          onClick={() => aoAdicionar(produto)}
        >
          {esgotado ? "Sem estoque no momento" : limite ? "Você já pegou todo o estoque" : "Pôr na sacola"}
        </button>
        {naSacola > 0 && <p className="nota">{naSacola} na sua sacola.</p>}
      </div>
    </div>
  );
}
