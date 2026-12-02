/**
 * Quebra um texto em até `maxLines` linhas respeitando `maxChars` por linha
 * para renderização limpa dentro de caixas SVG fixas.
 */
function wrapSvgText(text, maxChars = 30, maxLines = 2) {
  const words = String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (words.length === 0) return ['']

  const lines = []
  let current = ''

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i]
    const candidate = current ? `${current} ${word}` : word

    if (candidate.length <= maxChars) {
      current = candidate
      continue
    }

    if (lines.length + 1 >= maxLines) {
      const remaining = [current, ...words.slice(i)].filter(Boolean).join(' ')
      const clipped =
        remaining.length > maxChars
          ? `${remaining.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`
          : remaining
      lines.push(clipped)
      current = ''
      break
    }

    if (current) {
      lines.push(current)
      current = word
    } else {
      lines.push(`${word.slice(0, Math.max(1, maxChars - 1))}…`)
      current = ''
    }
  }

  if (current) {
    lines.push(current)
  }

  return lines.slice(0, maxLines)
}

const BRANCH_POSITIONS = [
  { side: 'left', boxX: 14, boxY: 14, curveStart: [335, 194], curveEnd: [289, 29] },
  { side: 'left', boxX: 14, boxY: 232, curveStart: [335, 224], curveEnd: [289, 247] },
  { side: 'right', boxX: 551, boxY: 14, curveStart: [505, 194], curveEnd: [551, 29] },
  { side: 'right', boxX: 551, boxY: 232, curveStart: [505, 224], curveEnd: [551, 247] },
]

export function StudyMindMapSvg({
  branches = [],
  shortTrack = 'Ciências Humanas',
  acertos = 0,
  totalQuestoes = 8,
  className = '',
}) {
  const centerLines = wrapSvgText(shortTrack, 22, 2)
  const ariaSummary = branches
    .map((branch) => {
      const temas = branch.questoes
        .map((q) => `Q${q.numero} ${q.tema} (${q.acertou ? 'dominado' : 'revisar'})`)
        .join('; ')
      return `${branch.nomeCurto} (${branch.acertos}/${branch.total}): ${temas}`
    })
    .join('. ')

  return (
    <svg
      viewBox="0 0 840 426"
      className={`mindmap-svg ${className}`.trim()}
      role="img"
      aria-label={`Mapa mental da trilha ${shortTrack}, com ${acertos} de ${totalQuestoes} acertos. ${ariaSummary}`}
    >
      {/* Conectores curvos do nó central aos 4 eixos */}
      {branches.slice(0, 4).map((branch, idx) => {
        const pos = BRANCH_POSITIONS[idx]
        const [sx, sy] = pos.curveStart
        const [ex, ey] = pos.curveEnd
        const cxMid = Math.round((sx + ex) / 2)
        const d = `M ${sx} ${sy} C ${cxMid} ${sy}, ${cxMid} ${ey}, ${ex} ${ey}`
        const spineX = pos.boxX + 137

        return (
          <g key={`links-${branch.id}`}>
            <path d={d} className="mindmap-svg__connector" />
            <line
              x1={spineX}
              y1={pos.boxY + 30}
              x2={spineX}
              y2={pos.boxY + 38}
              className="mindmap-svg__connector-sub"
            />
            <line
              x1={spineX}
              y1={pos.boxY + 90}
              x2={spineX}
              y2={pos.boxY + 98}
              className="mindmap-svg__connector-sub"
            />
          </g>
        )
      })}

      {/* Nó central */}
      <g className="mindmap-svg__center">
        <rect
          x="335"
          y="166"
          width="170"
          height="86"
          rx="10"
          className="mindmap-svg__center-box"
        />
        <text x="420" y="186" textAnchor="middle" className="mindmap-svg__center-eyebrow">
          MAPA MENTAL DA TRILHA
        </text>
        <text x="420" y="205" textAnchor="middle" className="mindmap-svg__center-title">
          {centerLines.map((line, i) => (
            <tspan key={line} x="420" dy={i === 0 ? 0 : 14}>
              {line}
            </tspan>
          ))}
        </text>
        <text x="420" y="241" textAnchor="middle" className="mindmap-svg__center-score">
          {acertos}/{totalQuestoes} acertos
        </text>
      </g>

      {/* 4 Ramos Cognitivos + 2 Temas cada */}
      {branches.slice(0, 4).map((branch, idx) => {
        const pos = BRANCH_POSITIONS[idx]
        const headerW = 275
        const headerH = 30
        const leafW = 275
        const leafH = 52

        return (
          <g key={branch.id}>
            <rect
              x={pos.boxX}
              y={pos.boxY}
              width={headerW}
              height={headerH}
              rx="6"
              className={`mindmap-svg__axis-box mindmap-svg__axis-box--${branch.nivel}`}
            />
            <text
              x={pos.boxX + 10}
              y={pos.boxY + 19}
              className="mindmap-svg__axis-title"
            >
              {wrapSvgText(branch.nomeCurto, 26, 1)[0]}
            </text>
            <text
              x={pos.boxX + headerW - 10}
              y={pos.boxY + 19}
              textAnchor="end"
              className="mindmap-svg__axis-score"
            >
              {branch.acertos}/{branch.total}
            </text>

            {branch.questoes.slice(0, 2).map((q, qIdx) => {
              const leafY = pos.boxY + 38 + qIdx * 60
              const themeLines = wrapSvgText(`Q${q.numero} · ${q.tema}`, 31, 2)
              const periodText = wrapSvgText(q.periodo, 34, 1)[0]

              return (
                <g key={q.id}>
                  <rect
                    x={pos.boxX}
                    y={leafY}
                    width={leafW}
                    height={leafH}
                    rx="6"
                    className={`mindmap-svg__leaf-box ${
                      q.acertou
                        ? 'mindmap-svg__leaf-box--ok'
                        : 'mindmap-svg__leaf-box--review'
                    }`}
                  />
                  <rect
                    x={pos.boxX + 8}
                    y={leafY + 13}
                    width="22"
                    height="22"
                    rx="11"
                    className={`mindmap-svg__badge ${
                      q.acertou
                        ? 'mindmap-svg__badge--ok'
                        : 'mindmap-svg__badge--review'
                    }`}
                  />
                  <text
                    x={pos.boxX + 19}
                    y={leafY + 28}
                    textAnchor="middle"
                    className="mindmap-svg__badge-text"
                  >
                    {q.acertou ? '✓' : '★'}
                  </text>

                  <text
                    x={pos.boxX + 38}
                    y={themeLines.length > 1 ? leafY + 17 : leafY + 22}
                    className="mindmap-svg__leaf-title"
                  >
                    {themeLines.map((line, lineIdx) => (
                      <tspan
                        key={`${q.id}-l${lineIdx}`}
                        x={pos.boxX + 38}
                        dy={lineIdx === 0 ? 0 : 12.5}
                      >
                        {line}
                      </tspan>
                    ))}
                  </text>

                  <text
                    x={pos.boxX + 38}
                    y={leafY + 43}
                    className="mindmap-svg__leaf-period"
                  >
                    {periodText}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}

      {/* Legenda compacta */}
      <g transform="translate(275, 404)">
        <circle cx="8" cy="6" r="6" className="mindmap-svg__badge mindmap-svg__badge--ok" />
        <text x="8" y="9.5" textAnchor="middle" className="mindmap-svg__badge-text-sm">
          ✓
        </text>
        <text x="20" y="10" className="mindmap-svg__legend-text">
          Tema dominado
        </text>

        <circle
          cx="154"
          cy="6"
          r="6"
          className="mindmap-svg__badge mindmap-svg__badge--review"
        />
        <text x="154" y="9.5" textAnchor="middle" className="mindmap-svg__badge-text-sm">
          ★
        </text>
        <text x="166" y="10" className="mindmap-svg__legend-text">
          Revisar primeiro (erro identificado)
        </text>
      </g>
    </svg>
  )
}
