import { catalogCoverage, integrationExamples } from './catalogCoverage';

export default function CatalogCoverage() {
  return (
    <>
      <section id='integrations' className='mb-16 scroll-mt-20 space-y-5'>
        <h2 className='text-2xl font-bold text-content'>Exemplos com integração</h2>
        <p className='text-sm text-content-secondary'>Estes componentes têm exemplos de uso abaixo. A demonstração ao vivo depende dos pré-requisitos indicados; eles não são importados pelo catálogo para manter a página utilizável sem esses serviços.</p>
        {integrationExamples.map((entry) => {
          const name = entry.path.split('/').pop().replace('.jsx', '');
          return (
            <article key={entry.path} id={'integration-' + name.toLowerCase()} data-integration-example={name} className='scroll-mt-24 rounded-xl border border-border bg-surface p-5'>
              <h3 className='text-lg font-semibold text-content'>{name}</h3>
              <p className='my-3 text-sm text-content-secondary'>{entry.note}</p>
              <pre className='overflow-x-auto rounded-lg bg-surface-secondary p-4 text-xs text-content'><code>{entry.code}</code></pre>
            </article>
          );
        })}
      </section>
      <section id='coverage' className='mb-16 scroll-mt-20'>
        <h2 className='mb-3 text-2xl font-bold text-content'>Índice de componentes UI</h2>
        <p className='mb-4 text-sm text-content-secondary'>{catalogCoverage.length} arquivos de componentes: {catalogCoverage.filter((entry) => entry.mode === 'interactive').length} com demonstração interativa e {integrationExamples.length} com exemplo de integração. Os arquivos index.js e hooks do Drawer são infraestrutura compartilhada.</p>
        <div className='overflow-x-auto rounded-lg border border-border'>
          <table className='w-full text-left text-sm' data-testid='catalog-coverage'>
            <caption className='sr-only'>Cobertura de exemplos dos componentes UI</caption>
            <thead className='bg-surface-secondary'><tr><th className='p-3'>Componente</th><th className='p-3'>Arquivo</th><th className='p-3'>Exemplo</th></tr></thead>
            <tbody>{catalogCoverage.map((entry) => (
              <tr key={entry.path} className='border-t border-border'>
                <td className='p-3 font-medium'>{entry.name}</td>
                <td className='p-3 text-content-secondary'>{entry.path.replace('src/components/ui/', '')}</td>
                <td className='p-3'><a className='text-primary-text underline' href={'#' + entry.anchor}>{entry.mode === 'interactive' ? 'Interativo' : 'Integração e pré-requisitos'}</a></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}
