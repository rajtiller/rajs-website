import { useEffect, useRef, useState } from 'react'
import './App.css'
import Cover from './components/Cover'
import QrCode from './components/QrCode'
import { addressOf, COMING, GAMES, SHELVES } from './games'


export default function App() {
  const [shown, setShown] = useState<{ name: string; address: string } | null>(null)
  return (
    <>
      <header>
        <h1>Raj's Games</h1>
        <p>Pick one and play. To get it on a phone, scan its code.</p>
        <button
          type="button"
          className="all-code"
          onClick={() => setShown({ name: "Raj's Games", address: window.location.origin + '/' })}
        >
          <CodeIcon /> Code for this page
        </button>
      </header>
      <main>
        {SHELVES.map((shelf) => (
          <section key={shelf.id} aria-labelledby={shelf.id}>
            <h2 id={shelf.id}>{shelf.title}</h2>
            <ul className="shelf">
              {GAMES.filter((g) => g.shelf === shelf.id).map((game) => (
                <li key={game.id} className="box" style={{ '--box': game.color } as React.CSSProperties}>
                  <a className="play" href={game.link}>
                    <Cover id={game.id} />
                    <span className="words">
                      <strong>{game.name}</strong>
                      <span>{game.about}</span>
                      <small>
                        {game.who}
                        {game.computerOnly && ' · needs a computer'}
                      </small>
                    </span>
                  </a>
                  <button
                    type="button"
                    className="code"
                    aria-label={`QR code for ${game.name}`}
                    onClick={() => setShown({ name: game.name, address: addressOf(game) })}
                  >
                    <CodeIcon />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="coming">
          <strong>Not ready yet:</strong> {COMING.join(', ')}
        </p>
      </main>
      <CodeDialog shown={shown} onClose={() => setShown(null)} />
    </>
  )
}

function CodeDialog({
  shown,
  onClose,
}: {
  shown: { name: string; address: string } | null
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (shown) ref.current?.showModal()
    else ref.current?.close()
  }, [shown])
  const close = () => {
    setCopied(false)
    onClose()
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby="code-title"
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
    >
      {shown && (
        <div className="code-card">
          <h2 id="code-title">{shown.name}</h2>
          <QrCode text={shown.address} label={`QR code that opens ${shown.address}`} />
          <p>Point a phone's camera at the code.</p>
          <a href={shown.address}>{shown.address.replace(/^https?:\/\/|\/$/g, '')}</a>
          <div className="row">
            <button
              type="button"
              onClick={() =>
                void navigator.clipboard?.writeText(shown.address).then(() => setCopied(true), () => {})
              }
            >
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <button type="button" onClick={close}>
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M2 2h7v7H2zm2 2v3h3V4zm7-2h7v7h-7zm2 2v3h3V4zM2 11h7v7H2zm2 2v3h3v-3zm7-2h3v3h-3zm4 4h3v3h-3zm0-4h3v2h-3zm-4 5h2v2h-2z" fillRule="evenodd" />
    </svg>
  )
}
