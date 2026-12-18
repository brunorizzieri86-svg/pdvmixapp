# PDVMix v1.40.0 — Cantinho do Açaí Premium + Nuvem e Equipe

Redesign aplicado diretamente à versão funcional.

## Novidades da v1.34.0
- Ajustes > "Tamanho da tela e das letras": Compacto, Médio ou Grande (cada aparelho guarda a sua escolha; padrão Grande).

## v1.29.1
- Todos os botões agora "afundam" e ganham destaque ao toque (efeito de pressionado, com vibração leve).

## v1.29.0
- Textos, botões e valores maiores e mais legíveis no celular (pedido, estoque, financeiro, caixa e cadastros).
- Itens do pedido em cartões grandes com botões de quantidade maiores.
- Logo do Cantinho do Açaí redondo com aro dourado na tela inicial; barra de meta dourada.

## Também na v1.28.x
- **Pagamento dividido**: botão "Dividir" no pedido; combine Pix, Crédito, Débito, Dinheiro e Fiado na mesma venda (ex.: Débito + Crédito, Pix + Dinheiro).
- Cada forma tem seu valor, "Metade" e "Restante"; Crédito com parcelas; Dinheiro com valor recebido e troco por linha.
- Barra "PAGO x de y" e botão Finalizar só libera quando o total fecha.
- Caixa, Financeiro, taxas por forma e exportações CSV somam cada forma separadamente.
- Fiado parcial: só o valor em fiado vira conta a receber.
- Botões Cancelar / Finalizar venda; nova janela "Venda concluída" com Imprimir/PDF e Enviar por WhatsApp.
- Menu rápido (ícone no canto esquerdo do topo).
- Aviso de estoque baixo na hora de adicionar ao pedido e na venda concluída.
- Sino com pontinho vermelho quando há estoque baixo ou recebimento atrasado; tocar abre a lista de avisos.
- Vendas antigas continuam funcionando.

## Mantido
- Mesmas posições dos módulos.
- Mesmos fluxos e funções.
- Início, Vender, Estoque, Caixa, Financeiro e Cadastros.
- Barra inferior com os mesmos acessos.

## Novo visual
- Fundo branco premium.
- Roxo usado apenas como destaque.
- Home com hero mais sofisticado.
- Atalhos com cards elevados, ícones maiores e cores suaves.
- Catálogo mais limpo e valorização das fotos.
- Pedido com colunas fixas: Item | Valor unit. | Qtd. | Subtotal.
- Pagamentos mais modernos.
- Dinheiro e troco com hierarquia visual mais clara.
- Venda concluída com visual premium.
- Estoque, Caixa, Financeiro e Cadastros no mesmo padrão.
- Navegação inferior refinada.

## Deploy
Versão interna: 1.34.0
Cache PWA: pdvmix-v1.34.0-cantinho-acai-tamanho


## v1.34.0 — Financeiro premium
- Resumo premium com comparação vs. período anterior
- Aba **Lucro e margem** (por produto, categoria, alertas de margem baixa/sem custo)
- Aba **A pagar** (vencidas, hoje, 7 dias) com confirmação de pagamento e aviso no sino
- **Fechamento de caixa** com conferência por forma de pagamento, sobra/falta, histórico, impressão/PDF e WhatsApp
- Botão **Relatório** do período (PDF/WhatsApp)


## v1.34.0 — Exportar tudo + cores por tipo
- Botão **Exportar** em Financeiro (todas as abas), Caixa, Estoque, Clientes e Fornecedores; também no fechamento de caixa e no comprovante da venda
- Cada exportação: **Gerar PDF** (imprimir/ver), **Salvar** (baixa o arquivo .pdf) e **WhatsApp** (compartilha o PDF; se o aparelho não permitir, envia o resumo em texto)
- Cores por tipo de informação (Pix, dinheiro, crédito, débito, entradas, saídas, lucro, vencimentos)
- Abas e períodos do Financeiro em grade, sem rolagem lateral


## v1.34.0 — Desfazer, corrigir e excluir
- Venda: Corrigir pagamento (inclusive dividir em várias formas), Refazer (reabre os itens no carrinho) e Desfazer (estorna caixa, estoque, fiado e carimbo de fidelidade); vendas desfeitas ficam listadas
- Compras e despesas: editar, desfazer pagamento, dar baixa e excluir (com opção de remover a entrada no estoque)
- Fiado: editar vencimento/cliente, desfazer recebimento
- Caixa: editar/excluir entradas e saídas manuais, reabrir caixa fechado; se o caixa da venda já estava fechado, o ajuste entra como estorno no caixa aberto
- Estoque: desfazer movimentação; Cadastros: excluir cliente/fornecedor sem histórico


## v1.34.0 — Fechamentos de caixa editáveis
- Lista completa de fechamentos (filtro por mês, total e diferença)
- Detalhe de cada fechamento: ver/corrigir lançamentos, incluir entrada/saída esquecida, corrigir contagem e abertura, exportar PDF/WhatsApp, reabrir (último)
- Corrigir forma de pagamento ou desfazer venda **dentro do fechamento original** (o caixa de hoje não muda) — o fechamento é recalculado sozinho


## v1.35.0 — Pedidos e Fechamentos
- Tela inicial reorganizada em grupos: Vendas, Dinheiro, Produtos e cadastros
- Novo botão **Pedidos**: pedidos por dia, filtros por pagamento, corrigir/desfazer, exportar
- Novo botão **Fechamentos**: Diário (caixa de hoje + anteriores) e Mensal (resumo, comparação, dia a dia, PDF)


## v1.40.0 — Nuvem e equipe (Neon)
- Várias pessoas usam o mesmo app (Júlia + mãe), cada uma no seu celular, com 100% das permissões.
- Ajustes > Nuvem e equipe: criar conta/loja, enviar dados, convidar por código, permissões, histórico "quem fez o quê".
- Sincronização automática por registro, funciona offline e envia quando a internet volta; estoque soma as baixas dos dois celulares.
- Backend: Neon (Postgres + Neon Auth), com RLS. Nenhuma senha de banco no código.

## v1.39.0 — Painel, alertas, metas e estoque inteligente
- Início: faixa de alertas, Hoje x ontem (pico e campeão do dia).
- Vender: mais vendidos fixos e desconto rápido (5%, 10%, R$).
- Fechamento: resumo pronto para WhatsApp.
- Financeiro: meta com anel e projeção, ponto de equilíbrio, lucro por produto, mapa de calor, calendário de contas, despesas fixas recorrentes.
- Estoque: semáforo, ficha técnica, validade, perdas, sugestão de compra, inventário rápido.

## v1.38.0 — Financeiro simplificado
- Resumo em ordem de leitura: quanto sobrou → como chegou nesse valor → contas em aberto → como pagaram → o que mais vendeu → entrou/saiu.
- Sem informação repetida, sem gráficos de pizza gigantes, sem a etiqueta "novo". Abas em 6 botões (A pagar inclui Compras).

## v1.37.0 — Corrigir itens e valor da venda
- Novo botão **Corrigir itens e valor** no gerenciador de venda: troca produto, quantidade e preço, adiciona/remove itens. Total, pagamento, caixa (inclusive dentro de fechamento já fechado), estoque e fiado se ajustam sozinhos.
- A tela "Corrigir pagamento" agora avisa como mudar o valor.

## v1.36.0 — Telas mais claras, manual e novos recursos
- Botão ? e dica em cada tela; **Manual do app** completo (Ajustes e Cadastros) com busca
- Caixa, Cadastros, Início e Vender reorganizados e mais compactos (sem rolagem lateral)
- Início: lucro de hoje, meta do mês, a receber e a pagar
- Operadores: nome de quem lançou/corrigiu cada venda
- Andamento do pedido (Em preparo › Pronto › Entregue), opcional em Ajustes
- Impressão de cupom (bobina 80 mm)
- Sino avisa fechamento com falta/sobra até ser marcado como conferido
