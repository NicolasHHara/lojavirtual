export default function Rodape() {
  return (
    <>
      <section id="sobre" className="sobre moldura">
        <h2>Como a gente escolhe</h2>
        <ol className="principios">
          <li>
            <span className="mono">01</span>
            <h3>Dura mais que a garantia</h3>
            <p>Corpo de metal, cabo trançado, tecla PBT. Se gasta rápido, não entra no catálogo.</p>
          </li>
          <li>
            <span className="mono">02</span>
            <h3>Ficha técnica de verdade</h3>
            <p>Toda peça mostra peso, conexão e números. Nada de “alta performance” sem dizer quanto.</p>
          </li>
          <li>
            <span className="mono">03</span>
            <h3>Estoque honesto</h3>
            <p>O número que aparece no cartão é o mesmo que está no banco. Acabou, aparece esgotado.</p>
          </li>
        </ol>
      </section>

      <footer id="ajuda" className="rodape">
        <div className="moldura rodape-grade">
          <div>
            <p className="marca marca-clara">bancada<span>.</span></p>
            <p className="suave-claro">Loja virtual feita em React consumindo uma API REST em PHP + MySQL.</p>
          </div>
          <div>
            <h4>Ajuda</h4>
            <ul>
              <li>O pagamento é só uma simulação.</li>
              <li>Use nome e e-mail fictícios.</li>
              <li>Pedidos aprovados baixam o estoque.</li>
            </ul>
          </div>
          <div>
            <h4>Projeto</h4>
            <ul>
              <li>Atividade: Loja Virtual — React + API Rest</li>
              <li>Material de apoio: Projeto Órbita</li>
              <li>© {new Date().getFullYear()} Bancada</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
