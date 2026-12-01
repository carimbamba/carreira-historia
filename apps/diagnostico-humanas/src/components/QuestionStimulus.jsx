import '../styles/stimulus.css'

/**
 * Renderiza os diferentes formatos de estímulo histórico da questão:
 * imagem (com descrição acessível), citação/texto-base, comparação de narrativas,
 * tabela histórica e linha do tempo cronológica.
 */
export function QuestionStimulus({ questao, compact = false }) {
  const isHistoriography =
    questao.tipoTextoBase &&
    questao.tipoTextoBase.toLowerCase().includes('historiografia')

  return (
    <div className={`stimulus-stack ${compact ? 'stimulus-stack--compact' : ''}`}>
      {questao.midia && (
        <figure className="stimulus-media">
          <div className="stimulus-media__frame">
            <img
              src={questao.midia.src}
              alt={questao.midia.alt}
              className="stimulus-media__img"
              loading={compact ? 'lazy' : 'eager'}
              decoding="async"
            />
          </div>
          <figcaption className="stimulus-media__caption">
            <span>{questao.midia.legenda}</span>
            {questao.midia.descricaoAcessivel && (
              <details className="stimulus-media__alt-details">
                <summary className="stimulus-media__alt-summary">
                  Descrição da imagem em texto (acessibilidade)
                </summary>
                <p className="stimulus-media__alt-text">
                  {questao.midia.descricaoAcessivel}
                </p>
              </details>
            )}
          </figcaption>
        </figure>
      )}

      {questao.linhaDoTempo && (
        <div
          className="stimulus-timeline"
          aria-label="Linha do tempo histórica"
        >
          <span className="stimulus-block-label">Linha do tempo</span>
          <ol className="stimulus-timeline__list">
            {questao.linhaDoTempo.map((item) => (
              <li key={item.marco} className="stimulus-timeline__item">
                <strong className="stimulus-timeline__date">{item.marco}</strong>
                <p className="stimulus-timeline__desc">{item.descricao}</p>
              </li>
            ))}
          </ol>
          {questao.referencia && !questao.textoBase && (
            <p className="stimulus-table__source">{questao.referencia}</p>
          )}
        </div>
      )}

      {questao.tabela && (
        <div className="stimulus-table-card">
          <div className="stimulus-table-scroll">
            <table className="stimulus-table">
              <caption className="stimulus-table__caption">
                {questao.tabela.titulo}
              </caption>
              <thead>
                <tr>
                  {questao.tabela.colunas.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {questao.tabela.linhas.map((linha, rowIdx) => (
                  <tr key={rowIdx}>
                    {linha.map((celula, colIdx) => (
                      <td key={colIdx}>{celula}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {questao.tabela.fonte && (
            <p className="stimulus-table__source">{questao.tabela.fonte}</p>
          )}
        </div>
      )}

      {questao.comparacao && (
        <div className="stimulus-compare">
          <span className="stimulus-block-label">
            {questao.comparacao.titulo}
          </span>
          <div className="stimulus-compare__grid">
            <div className="stimulus-compare__card">
              <strong className="stimulus-compare__label">
                {questao.comparacao.textoA.rotulo}
              </strong>
              <p className="stimulus-compare__body">
                {questao.comparacao.textoA.conteudo}
              </p>
            </div>
            <div className="stimulus-compare__card">
              <strong className="stimulus-compare__label">
                {questao.comparacao.textoB.rotulo}
              </strong>
              <p className="stimulus-compare__body">
                {questao.comparacao.textoB.conteudo}
              </p>
            </div>
          </div>
        </div>
      )}

      {questao.textoBase && (
        <figure
          className={`source-block ${
            isHistoriography ? 'source-block--historiography' : ''
          }`}
        >
          <blockquote className="source-block__quote">
            “{questao.textoBase}”
          </blockquote>
          {questao.referencia && (
            <figcaption className="source-block__citation">
              <cite>{questao.referencia}</cite>
            </figcaption>
          )}
        </figure>
      )}
    </div>
  )
}
