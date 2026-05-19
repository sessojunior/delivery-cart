# Delivery Cart

Delivery Cart é uma demonstração de carrinho para pizzaria construída com Next.js 16, React 19, TypeScript e Tailwind CSS.

## O que este projeto mostra

- separação entre domínio, regras de negócio e UI
- composição entre módulos com dependências claras
- montagem de pizzas, adição de bebidas e fechamento de pedido
- validações de ingredientes, extras, carrinho e checkout
- testes unitários cobrindo as regras centrais

## Como funciona a montagem da pizza

- A tela começa com pizza **Média**, borda **Normal** e massa **Tradicional**.
- O estado inicial também vem com **1 sabor**, observações vazias, carrinho vazio e pagamento em **Cartão**.
- Os tamanhos disponíveis na interface são:
	- `P` → 1 sabor
	- `M` → 2 sabores
	- `G` → 3 sabores
- O tamanho `GG` existe no catálogo com limite de **4 sabores**, mas está marcado como indisponível e não aparece para seleção.
- Ao trocar o tamanho da pizza, o app limpa os sabores já escolhidos e volta a quantidade de sabores para **1**.
- Só os sabores disponíveis podem ser escolhidos:
	- Marguerita
	- Pepperoni
	- Frango com Catupiry

## Ingredientes e adicionais

- Cada sabor começa com os ingredientes padrão do catálogo.
- É permitido remover e adicionar ingredientes manualmente.
- Um sabor nunca pode ficar sem ingredientes: ao tentar remover o último, a aplicação mostra o alerta de validação.
- Ingredientes extras disponíveis:
	- Azeitona
	- Bacon
- O ingrediente extra **Milho** existe no catálogo, mas está indisponível e aparece desabilitado na interface.
- O preço do extra é calculado no momento em que ele é marcado e dividido pela quantidade de sabores selecionada naquele instante.
- Quando a pizza tem mais de um sabor, o preço final usa a borda + a massa + o sabor mais caro + todos os extras selecionados.
- No carrinho, cada sabor mostra os ingredientes originais, os itens removidos e os extras aplicados.

## Regras para adicionar ao carrinho

- É obrigatório preencher **todos os slots de sabores** escolhidos antes de clicar em **Adicionar pizza ao carrinho**.
- Se algum slot ficar em branco, a pizza não entra no carrinho.
- Observações da pizza são opcionais.
- Depois de adicionar a pizza, a montagem volta para o estado inicial de edição.

## Bebidas e carrinho

- A página também permite adicionar bebidas ao carrinho.
- Bebidas disponíveis e estoque inicial no catálogo:
	- Soda Limonada — 5
	- Coca Cola — 4
	- Guaraná — 8
	- Água — 9
- O botão de adicionar fica desabilitado quando o estoque do item chega a zero.
- No fluxo atual, o estoque é apenas informativo; ele não é decrementado automaticamente pela interface.
- O carrinho aceita pizzas e produtos avulsos ao mesmo tempo.
- Produtos avulsos têm quantidade ajustável.
- Se você adicionar a mesma bebida novamente, a quantidade é somada no mesmo item do carrinho.
- A quantidade de produtos não cai abaixo de 1 pelo botão de diminuir; para zerar, use **Remover**.
- Cada pizza montada entra como um item separado.

## Checkout

- Para finalizar o pedido, é obrigatório preencher:
	- nome
	- endereço
	- telefone
	- e-mail
- A validação atual apenas verifica se os campos estão vazios; não há validação de formato.
- O carrinho não pode estar vazio.
- A forma de pagamento pode ser **Cartão** ou **Dinheiro**.
- O pedido final mostra um resumo na própria página.
- O objeto completo do pedido também é exibido no console do navegador.
- O resumo na tela mostra cliente, endereço, telefone, e-mail, forma de pagamento e total pago.

## Estrutura principal

- `app/page.tsx` — rota server-side que renderiza a experiência
- `components/delivery-page-client.tsx` — container cliente com estado e eventos
- `components/delivery-page-view.tsx` — camada puramente visual
- `lib/delivery-domain.ts` — catálogo, tipos e consultas de domínio
- `lib/delivery-logic.ts` — regras de negócio e helpers puros
- `lib/delivery-logic.test.ts` — testes da lógica principal

## Scripts úteis

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run lint` — executa o ESLint
- `npm run lint:autofix` — aplica correções automáticas permitidas pelo ESLint
- `npm run typecheck` — roda a checagem de tipos do TypeScript
- `npm run test` — executa a suíte Vitest
- `npm run build` — gera o build de produção

## Licença

Distribuído sob a licença MIT. Consulte `LICENSE.md`.
