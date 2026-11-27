// Camada de acesso à API REST em PHP (backend Órbita no XAMPP).
const enderecoApi = (import.meta.env.VITE_ENDERECO_API || "http://localhost/lojavirtual/backend").replace(/\/+$/, "");

async function requisitar(caminho, opcoes = {}) {
  const cabecalhos = { Accept: "application/json", ...(opcoes.headers || {}) };
  if (opcoes.body) cabecalhos["Content-Type"] = "application/json";

  let resposta;
  try {
    resposta = await fetch(enderecoApi + caminho, { ...opcoes, headers: cabecalhos });
  } catch (erro) {
    if (erro.name === "AbortError") throw erro;
    throw new Error("Não foi possível conectar à API. Confira se o Apache e o MySQL estão ligados no XAMPP.");
  }

  // fetch não rejeita em 4xx/5xx: a checagem precisa ser manual.
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(dados.mensagem || `Erro HTTP ${resposta.status}.`);
  return dados;
}

export const listarCategorias = (sinal) => requisitar("/api/categorias.php", { signal: sinal });
export const listarProdutos = (sinal) => requisitar("/api/produtos.php", { signal: sinal });
export const buscarProduto = (id) => requisitar(`/api/produtos.php?id=${encodeURIComponent(id)}`);
export const criarPedido = (dados) => requisitar("/api/pedidos.php", { method: "POST", body: JSON.stringify(dados) });
export const consultarPedido = (codigo) => requisitar(`/api/pedidos.php?codigo=${encodeURIComponent(codigo)}`);
export const simularPagamento = (codigo, resultado) =>
  requisitar(`/api/pagamentos.php?codigo=${encodeURIComponent(codigo)}`, {
    method: "POST",
    body: JSON.stringify({ resultado }),
  });
