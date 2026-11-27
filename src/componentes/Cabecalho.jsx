export default function Cabecalho({ quantidade, aoAbrirCarrinho }) {
  return (
    <header className="cabecalho">
      <div className="faixa">
        <span>Pagamento simulado · projeto acadêmico</span>
        <span className="faixa-dir">Frete grátis em todo o catálogo</span>
      </div>
      <div className="cabecalho-linha moldura">
        <a href="#topo" className="marca" aria-label="Bancada, início">
          bancada<span>.</span>
        </a>
        <nav className="nav" aria-label="Seções">
          <a href="#catalogo">Catálogo</a>
          <a href="#sobre">Sobre a loja</a>
          <a href="#ajuda">Ajuda</a>
        </nav>
        <button className="botao-sacola" onClick={aoAbrirCarrinho}>
          Sacola
          <span className="contador" aria-label={`${quantidade} itens`}>{quantidade}</span>
        </button>
      </div>
    </header>
  );
}
