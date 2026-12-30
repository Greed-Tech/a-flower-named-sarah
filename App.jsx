import { useEffect, useMemo, useState } from 'react'
import FlowerScene from './FlowerScene'
import './styles.css'

const UNLOCK_AT = new Date('2026-12-31T23:58:00+05:30').getTime()
const NEW_YEAR_AT = new Date('2027-01-01T00:00:00+05:30').getTime()

const pros = [
  ['She knows what she wants', 'A woman with direction. She does not need the world to tell her where she is going.'],
  ['Assertive', 'She knows how to stand her ground. Honestly, I would not have it any other way.'],
  ['Older than me', 'A little more experience, a little more wisdom… and an unfair advantage in making me nervous.'],
  ['Smart asf', 'Intelligence has always been attractive. You make that rather difficult to ignore.'],
  ['The way she loves her people', 'The way she cares for those close to her says more about her heart than she probably realises.'],
  ['Beautiful, and she knows it', 'Stunning is an understatement. The confidence? Equally dangerous.'],
  ['She makes me want to be better', 'Not because she asks me to change, but because becoming someone worthy of her makes me want to grow.'],
  ['Perfect', 'An admittedly biased observation. I shall not be accepting objections.'],
  ['Disciplined, yet so fun', 'A rare combination. She knows when to be serious and when to make everything less ordinary.'],
  ['Playful and cool', 'Somehow manages to be effortlessly interesting. Rather inconvenient for someone trying to play it cool.'],
  ['Prayerful', 'There is something beautiful about a heart that remembers to look towards God.'],
  ['Hope and assurance', 'Perhaps the most important one. She makes tomorrow feel a little less uncertain.'],
]
const thorns = [
  ['The disappearing replies', 'Her replies occasionally take the scenic route. I have grown accustomed to it, but I reserve the right to complain dramatically.'],
  ['The competition', 'She loves her friends. Which is lovely, really. I support friendship and togetherness. Am I slightly jealous? Perhaps.'],
  ['The alleged perfection', 'I genuinely struggled to find anything else. This is either a testament to her character or evidence that my judgement is compromised.'],
  ['A final warning', 'She has become rather difficult to get out of my head. No complaints department has been established for this issue.'],
]

function getTimeLeft() {
  return Math.max(0, UNLOCK_AT - Date.now())
}
function formatTime(ms) {
  const s = Math.floor(ms / 1000)
  const days = Math.floor(s / 86400)
  const hours = Math.floor((s % 86400) / 3600)
  const mins = Math.floor((s % 3600) / 60)
  const secs = s % 60
  return `${String(days).padStart(2,'0')} : ${String(hours).padStart(2,'0')} : ${String(mins).padStart(2,'0')} : ${String(secs).padStart(2,'0')}`
}

export default function App() {
  const [now, setNow] = useState(Date.now())
  const [stage, setStage] = useState('petals')
  const [active, setActive] = useState(null)
  const [shownPros, setShownPros] = useState(0)
  const [shownThorns, setShownThorns] = useState(0)
  const [letterOpen, setLetterOpen] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const unlocked = now >= UNLOCK_AT
  const newYear = now >= NEW_YEAR_AT
  const remaining = useMemo(() => getTimeLeft(), [now])

  useEffect(() => {
    if (!unlocked) return
    const timers = pros.map((_, i) => setTimeout(() => setShownPros(i + 1), 1800 + i * 1250))
    const switchTimer = setTimeout(() => setStage('thorns'), 1800 + pros.length * 1250 + 1600)
    const thornTimers = thorns.map((_, i) => setTimeout(() => setShownThorns(i + 1), 1800 + pros.length * 1250 + 2200 + i * 1500))
    const letterTimer = setTimeout(() => setStage('letter'), 1800 + pros.length * 1250 + 2200 + thorns.length * 1500 + 1800)
    return () => [...timers, switchTimer, ...thornTimers, letterTimer].forEach(clearTimeout)
  }, [unlocked])

  if (!unlocked) return (
    <main className="gate-screen">
      <div className="stars" />
      <div className="gate-content">
        <div className="tiny-rose">✿</div>
        <p className="eyebrow">A LITTLE SOMETHING FOR SARAH</p>
        <h1>Some things are<br/><em>worth waiting for.</em></h1>
        <p className="gate-copy">A small secret is resting here, waiting for the right moment to bloom.</p>
        <div className="seal">S</div>
        <p className="count-label">THE GARDEN OPENS IN</p>
        <div className="countdown">{formatTime(remaining)}</div>
        <p className="timezone">DAYS&nbsp; : &nbsp;HOURS&nbsp; : &nbsp;MINUTES&nbsp; : &nbsp;SECONDS<br/>31 DECEMBER 2026 · 11:58 PM · INDIA</p>
        <p className="gate-foot">Until then, let the mystery remain. ♡</p>
      </div>
    </main>
  )

  return (
    <main className="experience-screen">
      <div className="flower-stage"><FlowerScene /></div>
      <div className="story-panel">
        <p className="eyebrow">{stage === 'petals' ? 'CHAPTER I · THE PETALS' : stage === 'thorns' ? 'CHAPTER II · THE THORNS' : 'CHAPTER III · THE UNWRITTEN LETTER'}</p>
        <h1>{stage === 'petals' ? 'A flower named Sarah' : stage === 'thorns' ? 'Even roses have thorns.' : 'To Sarah,'} </h1>
        {stage === 'petals' && <>
          <p className="story-intro">Every petal holds a reason. Some will unfold on their own; the rest are yours to discover.</p>
          <div className="petal-grid">{pros.slice(0, shownPros).map((p, i) => <button className={`petal ${active === `p${i}` ? 'selected' : ''}`} key={p[0]} onClick={() => setActive(active === `p${i}` ? null : `p${i}`)}><span>{String(i+1).padStart(2,'0')}</span>{p[0]}</button>)}</div>
          {active?.startsWith('p') && <p className="reveal-text">{pros[Number(active.slice(1))][1]}</p>}
          <p className="hint">{shownPros < pros.length ? 'The rose is still blooming…' : 'The last petal has unfolded.'}</p>
        </>}
        {stage === 'thorns' && <>
          <p className="story-intro">Well, no rose is entirely without its thorns. Consider these my very serious complaints.</p>
          <div className="thorn-list">{thorns.slice(0, shownThorns).map((t, i) => <button className="thorn" key={t[0]} onClick={() => setActive(active === `t${i}` ? null : `t${i}`)}><span>♠</span><b>{t[0]}</b>{active === `t${i}` && <small>{t[1]}</small>}</button>)}</div>
          <p className="hint">A short list. I did my best. Honestly.</p>
        </>}
        {stage === 'letter' && <>
          <p className="story-intro">Some words are better kept until the year is almost gone.</p>
          <button className="open-letter" onClick={() => setLetterOpen(true)}>{letterOpen ? 'THE LETTER IS OPEN' : 'OPEN THE SEALED LETTER'} <span>♡</span></button>
          {letterOpen && <div className="letter-copy"><p>Another year is coming to an end, and somewhere between the conversations, laughter, little moments and everything in between, you have become someone rather special to me.</p><p>I do not know exactly what the coming year has written for either of us, and perhaps that is the beauty of it.</p><p>But I hope you know that I am still here. Still rooting for you, still wishing you the best, still finding new reasons to admire you.</p><p>And if there is one thing I know as this year comes to a close, it is that I am not quite done choosing you.</p><p>Some things are better left unwritten, at least for now.</p><em>Yours, perhaps a little more than you know. ♡</em></div>}
          {newYear && <div className="new-year"><h2>HAPPY NEW YEAR, SARAH.</h2><p>A new year. The same choice. ♡</p></div>}
          {!newYear && <p className="hint">The year has not turned just yet. Stay a little longer.</p>}
        </>}
      </div>
    </main>
  )
}
