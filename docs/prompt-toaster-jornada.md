Implemente um componente Toaster global no Apta Jornada, inspirado na API do Toastr (https://codeseven.github.io/toastr/demo.html), com aparência Material Design integrada à identidade atual.

Antes de alterar código, leia AGENTS.md e inspecione layout raiz, componentes compartilhados, tema, dependências e testes. Reaproveite a biblioteca de toast existente quando adequada. Siga a linguagem e os padrões do projeto. Não use jQuery.

Requisitos:
1. Monte um único host no layout/provider global, disponível em todas as rotas, inclusive login. Preserve Server Components e evite acesso ao navegador durante SSR.
2. API central: toaster.success(message, options), info, warning e danger; error como alias. Disponibilize useToaster(), dismiss(id) e clear(). Retorne o ID ao criar.
3. Opções: title, duration, action, id e position. duration=5000 por padrão; false ou null significa fechamento exclusivamente manual, sem timer. Botão fechar sempre disponível; Escape também pode fechar. Clique fora e clique no corpo não fecham.
4. Botão de ação: action={label,onClick,closeOnClick:true}. Aceite callbacks síncronos e assíncronos. Bloqueie cliques duplicados, pause timer durante a ação, feche após sucesso por padrão e mantenha aberto se closeOnClick=false. Trate rejeições sem Promise não capturada e dê feedback de erro.
5. Cores e ícones semânticos para success, info, warning e danger. Superfície, tipografia, borda, sombra, foco e contraste devem usar tokens do tema. A troca claro/escuro deve atualizar avisos abertos.
6. Posição padrão superior direita, responsiva no celular; permitir as seis posições usuais. Evitar sobreposição com controles fixos. Até três avisos visíveis, excedentes em fila, sem sobreposição entre eles. clear limpa visíveis e fila.
7. Pausar contagem em hover, foco nos controles e perda de foco da janela. ID estável deve impedir duplicações.
8. Acessibilidade: status para sucesso/informação, alert para atenção/erro; botões com nomes acessíveis e foco visível; não roubar foco ao abrir; respeitar prefers-reduced-motion.
9. Criar demonstração com os quatro tipos, modo manual, ação real mockada e troca de tema. Adicionar documentação de API e exemplos para serviços do cliente.
10. Adicionar testes de integração para auto-dismiss, persistência manual além de 5 segundos, fechamento manual, callback, dark/light e uso global. Rodar build e testes aplicáveis e informar impedimentos reais.

Exemplos esperados:
toaster.success('Marcação salva.');
toaster.warning('Existem inconsistências no cartão.', {duration:false});
toaster.danger('Não foi possível salvar.');
toaster.info('Cartão disponível.', {
  title:'Competência fechada',
  duration:false,
  action:{label:'Ver cartão',onClick:()=>router.push('/jornada/funcionarios')}
});

Implemente os arquivos e a integração; entregue o código concluído, locais alterados, exemplos de uso e resultados da validação.
