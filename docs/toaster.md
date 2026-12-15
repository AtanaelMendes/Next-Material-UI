# Toaster global

O host está montado uma única vez no layout raiz. Usa a dependência react-toastify já instalada e os tokens de tema do projeto, com aparência inspirada em Material Design.

```jsx
'use client';

import { toaster, useToaster } from '@/components/ui/toaster';

toaster.success('Registro salvo.');
toaster.info('Relatório em processamento.');
toaster.warning('Confira as marcações.');
toaster.danger('Falha ao salvar.', { duration: false });

const id = toaster.info('Cartão disponível.', {
  title: 'Competência fechada',
  duration: false,
  action: {
    label: 'Ver cartão',
    onClick: () => router.push('/jornada/funcionarios'),
  },
});
toaster.dismiss(id);
toaster.clear();
```

- Tipos: success, info, warning, danger; error é alias de danger.
- duration: 5000 por padrão; false ou null desabilita o temporizador.
- title: título opcional; mensagem aceita texto ou ReactNode.
- action: label e onClick obrigatórios; callback pode retornar Promise.
- action.closeOnClick: true por padrão; false mantém a notificação após sucesso.
- Enquanto a ação está em execução, o botão fica desabilitado e o timer pausa.
- Falha na ação mantém o original e exibe erro manual; trate erros específicos no callback quando necessário.
- id: identificador estável para impedir duplicação.
- position: top-right por padrão; aceita as seis posições de react-toastify.
- Até três visíveis; excedentes aguardam na fila. clear também limpa a fila.
- Fechamento pelo botão ou Escape; clique fora e arraste não fecham.
- Pausa ao passar o mouse, focar controles ou sair da janela.
- Tema herdado automaticamente, inclusive em notificações já abertas.
- Mensagens informativas usam role=status; warning/danger usam role=alert.
- useToaster() retorna a mesma API. Serviços do navegador podem importar toaster diretamente.
- Chame em eventos, efeitos ou respostas de operações no cliente. Server Components e Server Actions devem retornar dados para o cliente disparar o aviso.
- Demonstração: /components#toaster.

## Verificação

```sh
npm ci
npm run build
npx playwright test tests/e2e/toaster.spec.ts
```
