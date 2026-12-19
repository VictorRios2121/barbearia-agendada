export function ReservedPage({ title, identifier }: { title: string; identifier: string }) {
  return <section className="reserved-page" aria-labelledby="page-title">
    <p className="technical-label">{identifier}</p>
    <h1 id="page-title">{title}</h1>
    <div className="reserved-slot" aria-label={`Espaço reservado para ${title}`}>
      <p>Contêiner estrutural</p><span>Componentes deste módulo serão adicionados em uma próxima etapa.</span>
    </div>
  </section>;
}
