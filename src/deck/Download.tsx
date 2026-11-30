import { useContent, useLang } from '../content'

/** The PDF of the `?print` handout, rendered per language at deploy time by `scripts/pdf.mjs`. */
const pdfPath = (lang: string) => `${import.meta.env.BASE_URL}pdf/RotexAI-pitch-deck-${lang}.pdf`

const DOWNLOAD = 'M11 4h2v8.2l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4 3.3 3.3zM5 18h14v2H5z'

/** Download button, left of Play: saves the deck as a PDF in the language on screen. */
export function DownloadButton() {
  const { lang } = useLang()
  const label = useContent().deck.download
  return (
    <a
      className="deck-btn pdf-btn"
      href={pdfPath(lang)}
      download={`RotexAI-pitch-deck-${lang}.pdf`}
      aria-label={label}
      title={label}
      onMouseDown={(e) => e.preventDefault()}
    >
      <svg className="deck-icon" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path d={DOWNLOAD} />
      </svg>
      <span>PDF</span>
    </a>
  )
}
