import type { ReactNode } from 'react'

/** Small navy/gold line-art icons for scanning-aid use inside list items.
 *  Referenced from markdown via a `{icon:key}` prefix on a `- ` list line. */
const LIST_ICONS: Record<string, ReactNode> = {
  judgment: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18M9 21h6M5 7h14M5 7l-3 6a3 3 0 006 0l-3-6zM19 7l-3 6a3 3 0 006 0l-3-6z" />
    </svg>
  ),
  trust: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="12" r="5" />
      <circle cx="16" cy="12" r="5" />
    </svg>
  ),
  adaptivity: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h6c5 0 5 6 0 6H9c-5 0-5 6 0 6h7" />
      <path d="M13 15l3 3-3 3" />
    </svg>
  ),
  synthesis: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="5" />
      <circle cx="15" cy="8" r="5" />
      <circle cx="12" cy="15" r="5" />
    </svg>
  ),
}

const PLAYBOOK_PDFS: Record<string, string> = {
  'TRANSFORM™': 'https://drive.google.com/file/d/1LRSGHtQ_ilAV8XvhsPNb7SsthaoxRKtA/view?usp=sharing',
  'OPERATE™': 'https://drive.google.com/file/d/1xwE8S65QQygT1wpQID38ue7VVUQO5LUS/view?usp=sharing',
  'TRUST™': 'https://drive.google.com/file/d/1LorA0hDLIAPHkJJzrkadhp288qmJ4w9B/view?usp=sharing',
  'ASCEND™': 'https://drive.google.com/file/d/18xyZFkEggk7H6eks2Z-Wzfvz-ousaJgh/view?usp=sharing',
}

function resolveBracketLink(label: string): { href: string; external: boolean } | null {
  if (label === 'Framework Library') return { href: '#/?scroll=frameworks', external: false }

  const match = Object.keys(PLAYBOOK_PDFS).find(name => label.includes(name))
  if (match) return { href: PLAYBOOK_PDFS[match], external: true }

  return null
}

function parseInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const regex = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)]+)\)|\[([^\]]+)\]/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let i = 0

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))

    if (match[1] !== undefined) {
      nodes.push(<strong key={`${keyPrefix}-b-${i}`} className="text-stone-900 font-semibold">{parseInline(match[1], `${keyPrefix}-b-${i}`)}</strong>)
    } else if (match[2] !== undefined) {
      nodes.push(<em key={`${keyPrefix}-i-${i}`}>{parseInline(match[2], `${keyPrefix}-i-${i}`)}</em>)
    } else if (match[3] !== undefined) {
      // Real inline markdown link: [label](url) -- always external, since every
      // use of this form so far is a citation/source link, not an internal route.
      const label = match[3]
      const href = match[4]
      nodes.push(
        <a
          key={`${keyPrefix}-l-${i}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-700 hover:text-amber-800 underline underline-offset-2"
        >
          {label}
        </a>
      )
    } else if (match[5] !== undefined) {
      // Bare [label] with no following (url) -- resolved against the curated
      // framework-playbook/library shortcuts below, or printed literally.
      const label = match[5]
      const link = resolveBracketLink(label)
      if (link) {
        nodes.push(
          <a
            key={`${keyPrefix}-l-${i}`}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            className="text-amber-700 hover:text-amber-800 underline underline-offset-2"
          >
            {label}
          </a>
        )
      } else {
        nodes.push(`[${label}]`)
      }
    }
    lastIndex = regex.lastIndex
    i++
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))
  return nodes
}

export function renderMarkdown(content: string): ReactNode {
  const lines = content.split('\n')
  const blocks: ReactNode[] = []
  let paragraphBuffer: string[] = []
  let listBuffer: string[] = []
  let listOrdered = false
  let key = 0

  const flushParagraph = () => {
    if (paragraphBuffer.length) {
      const text = paragraphBuffer.join(' ').trim()
      if (text) {
        blocks.push(<p key={`p-${key}`} className="mb-6 leading-loose">{parseInline(text, `p-${key}`)}</p>)
        key++
      }
      paragraphBuffer = []
    }
  }

  const flushList = () => {
    if (listBuffer.length && listOrdered) {
      blocks.push(
        <ol key={`ol-${key}`} className="mb-6 pl-6 space-y-2.5 list-decimal marker:text-amber-700 marker:font-semibold">
          {listBuffer.map((item, idx) => (
            <li key={`li-${key}-${idx}`} className="leading-relaxed pl-1">{parseInline(item, `li-${key}-${idx}`)}</li>
          ))}
        </ol>
      )
      key++
      listBuffer = []
    } else if (listBuffer.length) {
      blocks.push(
        <ul key={`ul-${key}`} className="mb-6 pl-5 space-y-2.5 list-disc marker:text-amber-600">
          {listBuffer.map((item, idx) => {
            const iconMatch = item.match(/^\{icon:(\w+)\}\s*/)
            const icon = iconMatch ? LIST_ICONS[iconMatch[1]] : undefined
            if (icon) {
              const text = item.slice(iconMatch![0].length)
              return (
                <li key={`li-${key}-${idx}`} className="leading-relaxed list-none -ml-5 flex items-start gap-2.5">
                  <span className="mt-0.5 shrink-0 text-amber-600">{icon}</span>
                  <span>{parseInline(text, `li-${key}-${idx}`)}</span>
                </li>
              )
            }
            return <li key={`li-${key}-${idx}`} className="leading-relaxed">{parseInline(item, `li-${key}-${idx}`)}</li>
          })}
        </ul>
      )
      key++
      listBuffer = []
    }
  }

  const imageRegex = /^!\[([^\]]*)\]\(([^)]+)\)$/

  for (const rawLine of lines) {
    const line = rawLine.trim()

    if (line === '') {
      flushParagraph()
      flushList()
      continue
    }

    const imgMatch = line.match(imageRegex)
    if (imgMatch) {
      flushParagraph()
      flushList()
      const [, alt, src] = imgMatch
      if (src.endsWith('.mp4')) {
        // Same syntax as an image; the poster is the .mp4 path with _poster.jpg.
        blocks.push(
          <video
            key={`vid-${key}`}
            src={src}
            poster={src.replace(/\.mp4$/, '_poster.jpg')}
            aria-label={alt}
            controls
            playsInline
            preload="metadata"
            className="my-8 w-full aspect-video rounded-xl border border-stone-300 shadow-md shadow-stone-400/20"
          />
        )
        key++
        continue
      }
      blocks.push(
        <figure key={`img-${key}`} className="my-8 -mx-2 sm:mx-0">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full rounded-xl border border-stone-300 shadow-md shadow-stone-400/20"
          />
          {alt && <figcaption className="text-center text-stone-500 text-sm mt-2.5 italic">{alt}</figcaption>}
        </figure>
      )
      key++
      continue
    }

    if (line.startsWith('### ')) {
      flushParagraph()
      flushList()
      blocks.push(<h3 key={`h3-${key}`} className="text-xl font-semibold text-stone-900 mt-9 mb-3.5">{parseInline(line.slice(4), `h3-${key}`)}</h3>)
      key++
    } else if (line.startsWith('## ')) {
      flushParagraph()
      flushList()
      blocks.push(<h2 key={`h2-${key}`} className="text-2xl font-bold text-amber-800 mt-11 mb-4.5">{parseInline(line.slice(3), `h2-${key}`)}</h2>)
      key++
    } else if (line.startsWith('# ')) {
      continue
    } else if (line.startsWith('- ')) {
      flushParagraph()
      if (listOrdered) flushList()
      listOrdered = false
      listBuffer.push(line.slice(2))
    } else if (/^\d+\. /.test(line)) {
      // Numbered list line ("1. text"); numbering comes from the <ol> itself.
      flushParagraph()
      if (!listOrdered) flushList()
      listOrdered = true
      listBuffer.push(line.replace(/^\d+\. /, ''))
    } else {
      flushList()
      paragraphBuffer.push(line)
    }
  }
  flushParagraph()
  flushList()

  return <>{blocks}</>
}
