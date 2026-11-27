# Bancada — Loja Virtual em React + API REST em PHP

Loja virtual de acessórios para mesa de trabalho (fones, teclados, iluminação, energia e armazenamento).
O front-end foi feito em **React + Vite** e consome a **API REST em PHP + MySQL** configurada em aula
(projeto *Órbita*, rodando no XAMPP).

O projeto parte do material de apoio [Projeto Órbita](https://sandromartins.com.br/academia/lojavirtual/)
e depois recebeu uma identidade visual própria, a **Bancada**.

---

## O que a loja faz

| Recurso | Como funciona |
| --- | --- |
| Vitrine | Lista os produtos de `GET /api/produtos.php` com esqueleto de carregamento e mensagem de erro com “Tentar de novo”. |
| Categorias | Os filtros vêm de `GET /api/categorias.php`, com a contagem de produtos de cada uma. |
| Busca, ordenação e disponibilidade | Busca por nome, descrição ou categoria; ordena por preço ou nome; opção “Só disponíveis”. |
| Detalhe do produto | Abre um `<dialog>` e busca a ficha técnica completa em `GET /api/produtos.php?id=ID` (campo `especificacoes`). |
| Sacola | Gaveta lateral com controle de quantidade limitado ao estoque. Fica salva no `localStorage` e é sincronizada com o estoque atual sempre que o catálogo recarrega. |
| Pedido | `POST /api/pedidos.php` com nome, e-mail e itens. O total exibido no recibo é o que o **servidor** calculou. |
| Pagamento simulado | `POST /api/pagamentos.php?codigo=...` com `aprovado` ou `recusado`. A recusa permite tentar de novo; a aprovação esvazia a sacola e recarrega o catálogo com o estoque já baixado. |
| Responsivo | Funciona de 360 px até desktop; respeita `prefers-reduced-motion`. |

## Customização feita (o que muda em relação ao material de apoio)

- **Marca própria:** nome *Bancada*, logotipo em serifa, favicon e textos da loja.
- **Direção visual editorial:** papel off-white, tinta quase preta e um único acento (laranja-telha, tirado
  das próprias cores dos produtos). Tipografia *Instrument Serif* + *Instrument Sans* + *JetBrains Mono*
  para preços e fichas técnicas. Sem gradientes nem emojis.
- **Ilustrações próprias:** `DesenhoProduto.jsx` desenha em SVG os 19 tipos do campo `desenho` do banco
  (fone, intra, teclado, mouse, mousepad, caixa, microfone, luminária, monitor, braço, câmera, hub, suporte,
  carregador, cabo, bateria, SSD, pendrive e leitor), preenchidos com a `cor` de cada produto.
- **Componentes de referência do [21st.dev](https://21st.dev)**, reescritos em CSS puro (sem Tailwind/shadcn)
  para manter a estrutura simples do material:
  - *Product Card* (deltacomponents): poço quadrado com a peça “subindo” no hover, selo sobreposto
    (“Esgotado”, “Restam N”) e rodapé título / categoria / preço;
  - *Drawer — Shopping Cart* (shaban): sacola como gaveta lateral com cabeçalho, lista com passo de quantidade,
    resumo e rodapé fixo;
  - *Ecommerce Category Page* (mohammadshehadeh): chips de categoria com contagem, busca, ordenação e estado vazio.
- **Fluxo de compra em etapas** (Sacola → Dados e pagamento) com recibo e carimbo de status (pendente / recusado / pago).

## Estrutura

```
lojaVirtual_27.11/
├── index.html
├── .env.example            # VITE_ENDERECO_API
├── vite.config.js
├── public/marca.svg
└── src/
    ├── principal.jsx       # ponto de entrada
    ├── Aplicacao.jsx       # estado global: produtos, categorias, sacola, diálogos
    ├── estilos.css
    ├── servicos/
    │   ├── api.js          # todas as chamadas fetch para a API PHP
    │   └── carrinho.js     # funções puras da sacola e formatação de moeda
    └── componentes/
        ├── Cabecalho.jsx
        ├── Vitrine.jsx         # abertura + filtros + grade
        ├── CartaoProduto.jsx
        ├── DetalheProduto.jsx
        ├── Carrinho.jsx
        ├── Finalizacao.jsx     # pedido + pagamento simulado
        ├── DesenhoProduto.jsx  # ilustrações SVG
        └── Rodape.jsx
```

## Endpoints usados

Base: `http://localhost/lojavirtual/backend`

| Método | Endpoint | Uso no front |
| --- | --- | --- |
| GET | `/api/produtos.php` | vitrine |
| GET | `/api/produtos.php?id=ID` | ficha técnica no detalhe |
| GET | `/api/categorias.php` | filtros |
| POST | `/api/pedidos.php` | criar pedido `{ nome, email, itens: [{ produto_id, quantidade }] }` |
| GET | `/api/pedidos.php?codigo=COD` | consultar pedido (disponível em `api.js`) |
| POST | `/api/pagamentos.php?codigo=COD` | `{ "resultado": "aprovado" \| "recusado" }` |

## Como rodar

### 1. Back-end (XAMPP)

1. Copie a API para `C:\xampp\htdocs\lojavirtual\backend`.
2. No painel do XAMPP, inicie **Apache** e **MySQL**.
3. Em `http://localhost/phpmyadmin`, importe `banco/estrutura.sql` e depois `banco/produtos.sql`
   (cria o banco `orbita_simples` com 5 categorias e 32 produtos).
4. Teste: `http://localhost/lojavirtual/backend/api/produtos.php` deve devolver um JSON.

### 2. Front-end

Requer Node.js 20.19+ (ou 22.12+).

```bash
npm install
cp .env.example .env      # ajuste o endereço se a API estiver em outro lugar
npm run dev
```

Abra `http://localhost:5173`. A API libera CORS para as portas `5173` por padrão
(`config/configuracao.php` do back-end).

```bash
npm run build     # gera a versão de produção em dist/
```

## Teste rápido do fluxo

1. Abra um produto, veja a ficha técnica e clique em **Pôr na sacola**.
2. Abra a **Sacola**, ajuste a quantidade e clique em **Fechar pedido**.
3. Preencha com dados fictícios (ex.: *Aluno Exemplo*, *aluno@example.com*) e **Crie o pedido**.
4. Clique em **Simular recusa** (o estoque não muda) e depois em **Aprovar pagamento**.
5. Volte ao catálogo: o estoque do produto comprado diminuiu.

> O pagamento é **apenas uma simulação**. Não use dados reais.

## Tecnologias

React 19 · Vite 7 · CSS puro · Fetch API · PHP 8 · MySQL/MariaDB (XAMPP)
