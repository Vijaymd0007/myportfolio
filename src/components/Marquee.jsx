import { MARQUEE } from '../data'

const Group = ({ k }) => MARQUEE.flatMap((t) => [<span key={`${k}${t}`}>{t}</span>, <span className="f" key={`${k}${t}*`}>✦</span>])

export default function Marquee() {
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-in"><Group k="a" /><Group k="b" /></div>
    </div>
  )
}
