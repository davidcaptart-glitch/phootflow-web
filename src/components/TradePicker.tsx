import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { useI18n } from '@/i18n/context';
import { TRADES } from '@/data/trades';
import Tag from './Tag';

const WIDE = '(min-width: 761px)';
const img = (id: string, mobile = false) => `/assets/web/${id}${mobile ? '-m' : ''}.webp`;

/** Se adelanta la captura al pasar por encima: al pulsar ya está. */
function preload(id: string) {
  new Image().src = img(id, !window.matchMedia(WIDE).matches);
}

/** Portada: pulsas tu oficio y cambia la captura, el color y el texto. Pestañas con teclado (flechas, Inicio, Fin). */
export default function TradePicker() {
  const { t, lang } = useI18n();
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const trade = TRADES[current];

  function onKeyDown(e: KeyboardEvent) {
    const last = TRADES.length - 1;
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="picker" style={{ '--c': trade.color } as CSSProperties}>
      <div className="picker-list" role="tablist" aria-label={t.hero.picker} onKeyDown={onKeyDown}>
        {TRADES.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`oficio-${x.id}`}
            aria-selected={i === current}
            aria-controls="oficio-panel"
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            onPointerEnter={() => preload(x.id)}
          >
            <img src={`/assets/web/icons/${x.id}.svg`} alt="" width="26" height="26" />
            <span>{x.name[lang]}</span>
            {!x.available && <em>{t.soon}</em>}
          </button>
        ))}
      </div>
      <div className="picker-view" role="tabpanel" id="oficio-panel" aria-labelledby={`oficio-${trade.id}`} tabIndex={0}>
        <picture>
          <source media={WIDE} srcSet={img(trade.id)} />
          <img src={img(trade.id, true)} alt={trade.alt[lang]} width="1280" height="688" fetchPriority="high" />
        </picture>
        <div className="picker-text">
          <div>
            <h2>{trade.name[lang]}</h2>
            <p>{trade.text[lang]}</p>
            <p className="small">{t.hero.with} {trade.modules.join(' · ')}</p>
          </div>
          <Tag available={trade.available} />
        </div>
      </div>
    </div>
  );
}
