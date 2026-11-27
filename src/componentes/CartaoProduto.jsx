// Inspirado no "Product Card" (deltacomponents) do 21st.dev: poço quadrado,
// selo sobreposto e rodapé título / subtítulo / preço. Reescrito em CSS puro.
import DesenhoProduto from "./DesenhoProduto.jsx";
import { formatarMoeda } from "../servicos/carrinho.js";

function selo(estoque) {
  if (estoque === 0) return { texto: "Esgotado", classe: "selo selo-off" };
  if (estoque <= 5) return { texto: `Restam ${estoque}`, classe: "selo selo-alerta" };
  return null;
}

export default function CartaoProduto({ produto, numero, aoAdicionar, aoDetalhar }) {
  const s = selo(produto.estoque);
  const esgotado = produto.estoque === 0;

  return (
    <article className={`cartao ${esgotado ? "cartao-esgotado" : ""}`}>
      <button
        className="cartao-poco"
        style={{ "--cor": produto.cor }}
        onClick={() => aoDetalhar(produto)}
        aria-label={`Ver detalhes de ${produto.nome}`}
      >
        <span className="cartao-num">{String(numero).padStart(2, "0")}</span>
        {s && <span className={s.classe}>{s.texto}</span>}
        <DesenhoProduto tipo={produto.desenho} cor={produto.cor} titulo={produto.nome} />
      </button>
      <div className="cartao-rodape">
        <div className="cartao-texto">
          <h3>{produto.nome}</h3>
          <p>{produto.categoria}</p>
        </div>
        <span className="cartao-preco">{formatarMoeda(produto.preco_centavos)}</span>
      </div>
      <button className="cartao-add" disabled={esgotado} onClick={() => aoAdicionar(produto)}>
        {esgotado ? "Sem estoque" : "Pôr na sacola"}
      </button>
    </article>
  );
}
