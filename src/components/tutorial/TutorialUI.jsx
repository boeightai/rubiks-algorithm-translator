/*
 * Rubik's Cube Algorithm Translator
 * Copyright (C) 2025 Bo Nam
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

// Small presentational building blocks for the V2 tutorial step screen.

/**
 * Renders METHOD.md text verbatim. Segments wrapped in backticks are shown
 * as notation chips, exactly as METHOD.md formats them; nothing is rewritten.
 */
export function RichText({ text }) {
  if (!text) return null
  const parts = String(text).split('`')
  return (
    <>
      {parts.map((part, index) => (
        index % 2 === 1
          ? <code key={index} className="method-code">{part}</code>
          : <span key={index}>{part}</span>
      ))}
    </>
  )
}

/**
 * Hailey's mascot, used as-is. cube-icon.png has a white background, so it
 * sits inside a white circle that reads cleanly in both light and dark mode.
 */
export function Mascot({ size = 56, className = '', decorative = true }) {
  return (
    <span
      className={`mascot-badge ${className}`.trim()}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <img
        src="/images/icons/cube-icon.png"
        alt={decorative ? '' : 'Cartoon Rubik\'s cube character with a smiling yellow face, magenta arms and cyan feet'}
        draggable="false"
      />
    </span>
  )
}

/** Clearly labeled stand-in for content that does not exist yet. */
export function Placeholder({ label, shape = 'box', mascot = null, mascotClassName = '' }) {
  return (
    <div className={`wotc-placeholder wotc-placeholder--${shape}`} role="note">
      {mascot && <Mascot size={mascot} className={mascotClassName} />}
      <span>{label}</span>
    </div>
  )
}

/** Labeled section within a step column or below the columns. */
export function StepSection({ title, children, className = '' }) {
  return (
    <section className={`step-section ${className}`.trim()}>
      {title && <h3 className="step-section-title">{title}</h3>}
      {children}
    </section>
  )
}

/** METHOD.md bullet/numbered lists, including one level of nested bullets. */
export function InstructionList({ blocks }) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null

  const renderItems = (items) => items.map((item, index) => {
    if (typeof item === 'string') {
      return <li key={index}><RichText text={item} /></li>
    }
    return (
      <li key={index}>
        <RichText text={item.text} />
        {Array.isArray(item.items) && <ul>{renderItems(item.items)}</ul>}
      </li>
    )
  })

  return (
    <div className="instruction-text">
      {blocks.map((block, index) => (
        block.type === 'ol'
          ? <ol key={index}>{renderItems(block.items)}</ol>
          : <ul key={index}>{renderItems(block.items)}</ul>
      ))}
    </div>
  )
}
