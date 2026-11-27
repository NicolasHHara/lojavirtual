// Funções puras do carrinho: recebem a lista atual e devolvem uma nova.
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatarMoeda = (centavos) => moeda.format((centavos || 0) / 100);

export const calcularTotal = (itens) =>
  itens.reduce((soma, item) => soma + item.produto.preco_centavos * item.quantidade, 0);

export const contarItens = (itens) => itens.reduce((soma, item) => soma + item.quantidade, 0);

export function adicionarItem(itens, produto) {
  const existente = itens.find((item) => item.produto.id === produto.id);
  if (!existente) return produto.estoque > 0 ? [...itens, { produto, quantidade: 1 }] : itens;
  if (existente.quantidade >= produto.estoque) return itens;
  return itens.map((item) =>
    item.produto.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
  );
}

export function alterarQuantidade(itens, id, quantidade) {
  if (quantidade <= 0) return itens.filter((item) => item.produto.id !== id);
  return itens.map((item) =>
    item.produto.id === id
      ? { ...item, quantidade: Math.min(quantidade, item.produto.estoque) }
      : item,
  );
}
