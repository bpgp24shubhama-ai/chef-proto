import { useState } from 'react'
import { motion } from 'framer-motion'
import { Highlight, themes } from 'prism-react-renderer'
import { Folder, File, FileText } from 'lucide-react'

const transition = { duration: 0.2, ease: 'easeOut' }

/** Custom Prism theme matching the design-system code tokens. */
const codeTheme = {
  plain: {
    color: '#CADCFC',
    backgroundColor: '#16213E',
  },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#8A9BBF', fontStyle: 'italic' } },
    { types: ['string', 'attr-value'], style: { color: '#8FD19E' } },
    { types: ['keyword', 'selector', 'important'], style: { color: '#FF8C6B' } },
    { types: ['function', 'builtin'], style: { color: '#82AAFF' } },
    { types: ['symbol', 'number', 'constant'], style: { color: '#F78C6C' } },
    { types: ['punctuation'], style: { color: '#89DDFF' } },
    { types: ['variable'], style: { color: '#CADCFC' } },
    { types: ['operator'], style: { color: '#89DDFF' } },
    { types: ['class-name'], style: { color: '#FFCB6B' } },
  ],
}

function CodeScreen({ preset, onBack, onValidate }) {
  const [code, setCode] = useState(preset.recipeCode)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={transition}
      style={{ paddingBottom: 80 }}
    >
      <div
        className="max-w-screen"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 0,
          minHeight: 'calc(100vh - 132px)',
        }}
      >
        {/* ── LEFT — Code pane ─────────────────────────────────── */}
        <div style={{ display: 'flex', borderRight: '1px solid var(--color-card-border)' }}>
          {/* File tree */}
          <div className="file-tree">
            <div className="file-tree__item">
              <Folder size={14} /> <span>my_cookbook/</span>
            </div>
            <div className="file-tree__item file-tree__item--indent">
              <Folder size={14} /> <span>recipes/</span>
            </div>
            <div className="file-tree__item file-tree__item--indent file-tree__item--active" style={{ paddingLeft: 32 }}>
              <File size={14} /> <span>default.rb</span>
            </div>
            <div className="file-tree__item file-tree__item--indent">
              <Folder size={14} /> <span>templates/</span>
            </div>
            <div className="file-tree__item file-tree__item--indent">
              <FileText size={14} /> <span>metadata.rb</span>
            </div>
          </div>

          {/* Code editor */}
          <div className="code-pane" style={{ flex: 1, borderRadius: 0 }}>
            <Highlight theme={codeTheme} code={code} language="ruby">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre style={{ ...style, margin: 0, padding: 20, overflowX: 'auto', minHeight: '100%' }}>
                  {tokens.map((line, i) => {
                    const lineProps = getLineProps({ line, key: i })
                    return (
                      <div key={i} {...lineProps} style={{ ...lineProps.style, display: 'table-row' }}>
                        <span
                          style={{
                            display: 'table-cell',
                            paddingRight: 16,
                            userSelect: 'none',
                            opacity: 0.35,
                            textAlign: 'right',
                            width: 40,
                            fontSize: 12,
                          }}
                        >
                          {i + 1}
                        </span>
                        <span style={{ display: 'table-cell' }}>
                          {line.map((token, key) => (
                            <span key={key} {...getTokenProps({ token, key })} />
                          ))}
                        </span>
                      </div>
                    )
                  })}
                </pre>
              )}
            </Highlight>
          </div>
        </div>

        {/* ── RIGHT — Explanation pane ──────────────────────────── */}
        <div style={{ padding: 32, overflowY: 'auto' }}>
          {/* Plain-English Summary */}
          <p className="eyebrow">Plain-English Summary</p>
          <p
            style={{
              fontSize: 15,
              color: 'var(--color-navy)',
              lineHeight: 1.7,
              marginBottom: 0,
            }}
          >
            {preset.plainEnglish}
          </p>

          <hr className="divider" />

          {/* Actions */}
          <p className="eyebrow">What this will do on target nodes</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {preset.actions.map((action, i) => (
              <li
                key={i}
                style={{
                  fontSize: 14,
                  lineHeight: 1.8,
                  color: 'var(--color-text-dark)',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 8,
                }}
              >
                <span style={{ color: 'var(--color-orange)', fontSize: 11, flexShrink: 0 }}>&#9656;</span>
                {action}
              </li>
            ))}
          </ul>

          <hr className="divider" />

          {/* Attributes table */}
          <p className="eyebrow">Attribute Precedence</p>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13,
            }}
          >
            <thead>
              <tr
                style={{
                  borderBottom: '1px solid var(--color-divider)',
                  textAlign: 'left',
                }}
              >
                <th style={{ padding: '8px 12px 8px 0', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                  Attribute
                </th>
                <th style={{ padding: '8px 12px', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                  Default
                </th>
                <th style={{ padding: '8px 0 8px 12px', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                  Environment
                </th>
              </tr>
            </thead>
            <tbody>
              {preset.attributes.map((attr, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottom: '1px solid var(--color-card-border)',
                  }}
                >
                  <td
                    style={{
                      padding: '8px 12px 8px 0',
                      fontFamily: 'var(--font-family-mono)',
                      fontSize: 12,
                      color: 'var(--color-teal)',
                    }}
                  >
                    {attr.name}
                  </td>
                  <td
                    style={{
                      padding: '8px 12px',
                      fontFamily: 'var(--font-family-mono)',
                      fontSize: 12,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {attr.default}
                  </td>
                  <td
                    style={{
                      padding: '8px 0 8px 12px',
                      fontFamily: 'var(--font-family-mono)',
                      fontSize: 12,
                      color: 'var(--color-text-dark)',
                    }}
                  >
                    {attr.env}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Sticky action bar ─────────────────────────────────── */}
      <div className="action-bar">
        <button id="code-back-btn" className="btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <button id="validate-btn" className="btn-primary" onClick={onValidate}>
          Validate in sandbox →
        </button>
      </div>
    </motion.div>
  )
}

export default CodeScreen
