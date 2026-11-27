import { useState } from "react";
import { criarPedido, simularPagamento } from "../servicos/api.js";
import { calcularTotal, formatarMoeda } from "../servicos/carrinho.js";

// Três momentos: dados do comprador → pedido criado (pendente) → resultado.
export default function Finalizacao({ itens, aoConcluir, aoVoltar, aoFechar }) {
  const [pedido, setPedido] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  async function enviarDados(evento) {
    evento.preventDefault();
    const form = new FormData(evento.currentTarget);
    setEnviando(true);
    setErro("");
    try {
      const criado = await criarPedido({
        nome: form.get("nome").trim(),
        email: form.get("email").trim(),
        itens: itens.map((i) => ({ produto_id: i.produto.id, quantidade: i.quantidade })),
      });
      setPedido(criado);
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  }

  async function pagar(resultado) {
    setEnviando(true);
    setErro("");
    try {
      const atualizado = await simularPagamento(pedido.codigo, resultado);
      setPedido(atualizado);
      if (atualizado.status === "pago") aoConcluir();
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  }

  // 1. Dados
  if (!pedido) {
    return (
      <form className="gaveta-corpo formulario" onSubmit={enviarDados}>
        <p className="suave">
          Use dados fictícios. Nenhum cartão ou Pix é cobrado: o pagamento é uma simulação da API.
        </p>
        <label>
          Nome completo
          <input name="nome" required maxLength={100} autoComplete="name" placeholder="Aluno Exemplo" />
        </label>
        <label>
          E-mail
          <input name="email" type="email" required maxLength={150} autoComplete="email" placeholder="aluno@example.com" />
        </label>

        <div className="resumo resumo-borda">
          {itens.map((i) => (
            <div key={i.produto.id}>
              <span>{i.quantidade}× {i.produto.nome}</span>
              <span className="mono">{formatarMoeda(i.produto.preco_centavos * i.quantidade)}</span>
            </div>
          ))}
          <div className="resumo-total"><span>Total</span><span className="mono">{formatarMoeda(calcularTotal(itens))}</span></div>
        </div>

        {erro && <p className="erro" role="alert">{erro}</p>}

        <div className="duas-acoes">
          <button type="button" className="botao" onClick={aoVoltar}>Voltar</button>
          <button className="botao botao-cheio" disabled={enviando}>{enviando ? "Criando pedido…" : "Criar pedido"}</button>
        </div>
      </form>
    );
  }

  // 3. Resultado: pago
  if (pedido.status === "pago") {
    return (
      <div className="gaveta-corpo resultado">
        <p className="carimbo">Pago</p>
        <h3>Pedido confirmado.</h3>
        <p className="suave">
          Obrigado, {pedido.nome.split(" ")[0]}. O estoque já foi baixado no banco.
        </p>
        <PedidoResumo pedido={pedido} />
        <button className="botao botao-cheio botao-largo" onClick={aoFechar}>Continuar comprando</button>
      </div>
    );
  }

  // 2. Pendente ou recusado: escolher o resultado da simulação
  return (
    <div className="gaveta-corpo resultado">
      {pedido.status === "recusado" ? (
        <>
          <p className="carimbo carimbo-recusado">Recusado</p>
          <h3>O pagamento não passou.</h3>
          <p className="suave">Nada foi baixado do estoque. Dá para tentar de novo com o mesmo pedido.</p>
        </>
      ) : (
        <>
          <p className="carimbo carimbo-pendente">Aguardando pagamento</p>
          <h3>Pedido criado.</h3>
          <p className="suave">Escolha como a simulação deve responder.</p>
        </>
      )}

      <PedidoResumo pedido={pedido} />
      {erro && <p className="erro" role="alert">{erro}</p>}

      <div className="duas-acoes">
        <button className="botao" disabled={enviando} onClick={() => pagar("recusado")}>Simular recusa</button>
        <button className="botao botao-cheio" disabled={enviando} onClick={() => pagar("aprovado")}>
          {enviando ? "Processando…" : "Aprovar pagamento"}
        </button>
      </div>
    </div>
  );
}

function PedidoResumo({ pedido }) {
  return (
    <div className="recibo">
      <div className="recibo-linha">
        <span>Código</span>
        <span className="mono recibo-codigo">{pedido.codigo.slice(0, 8)}…{pedido.codigo.slice(-4)}</span>
      </div>
      {(pedido.itens || []).map((i) => (
        <div key={i.produto_id} className="recibo-linha">
          <span>{i.quantidade}× {i.nome}</span>
          <span className="mono">{formatarMoeda(i.preco_centavos * i.quantidade)}</span>
        </div>
      ))}
      <div className="recibo-linha recibo-total">
        <span>Total cobrado</span>
        <span className="mono">{formatarMoeda(pedido.total_centavos)}</span>
      </div>
    </div>
  );
}
