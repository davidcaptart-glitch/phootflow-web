import { useEffect } from 'react';
import ContactForm from '@/components/ContactForm';
import Tag from '@/components/Tag';
import TradePicker from '@/components/TradePicker';
import { DOWNLOAD_URL_WINDOWS, MOBILE_LITE_URL, MOBILE_PRO_URL, RELEASES_URL, SCAN_APK_URL, SCAN_INFO_URL } from '@/config/download';
import { MODULE_GROUPS } from '@/data/modules';
import { useI18n } from '@/i18n/context';

/** Nombres de sección de la web anterior y en español: los enlaces que ya circulan siguen llevando a su sitio. */
function Anchors({ ids }: { ids: string[] }) {
  return <>{ids.map((id) => <span key={id} id={id} className="anchor" />)}</>;
}

function Picture({ name, alt, size, mobileSize }: { name: string; alt: string; size: [number, number]; mobileSize: [number, number] }) {
  return (
    <picture>
      <source media="(min-width: 761px)" srcSet={`/assets/web/${name}.webp`} width={size[0]} height={size[1]} />
      <img src={`/assets/web/${name}-m.webp`} alt={alt} width={mobileSize[0]} height={mobileSize[1]} loading="lazy" />
    </picture>
  );
}

const RESULTS = ['anillo', 'camiseta', 'figura', 'furgoneta'];

function Header() {
  const { t, lang, setLang } = useI18n();
  return (
    <header className="header">
      <a href="#inicio" className="brand"><img src="/assets/web/mark.png" alt="" width="26" height="26" />PhootFlow</a>
      <nav aria-label={t.nav.label}>
        <a href="#oficios">{t.nav.trades}</a>
        <a href="#modulos">{t.nav.modules}</a>
        <a href="#tus-archivos">{t.nav.files}</a>
        <a href="#licencia">{t.nav.license}</a>
      </nav>
      <div className="lang" role="group" aria-label={t.nav.language}>
        <button type="button" lang="es" aria-label="Español" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
        <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      </div>
      <a href="#descargar" className="button">{t.nav.download}</a>
    </header>
  );
}

function Downloads() {
  const d = useI18n().t.download;
  return (
    <section className="band" aria-labelledby="t-descargar">
      <Anchors ids={['descargar', 'download']} />
      <div className="wrap">
        <h2 id="t-descargar">{d.title}</h2>
        <div className="downloads">
          <div className="windows">
            <h3>{d.windows}</h3>
            <p>{d.windowsText}</p>
            <a href={DOWNLOAD_URL_WINDOWS} className="button">{d.button}</a>
            <p>{d.license} <a href="#licencia" className="link">{d.ask}</a></p>
            <p className="small">{d.notes}</p>
          </div>
          <div className="mobile">
            <Anchors ids={['movil', 'mobile']} />
            <h3>{d.mobile}</h3>
            <div>
              <h4>Lite</h4>
              <p>{d.lite}</p>
              <a href={MOBILE_LITE_URL} className="link">{d.liteButton}</a>
            </div>
            <div>
              <h4>Pro</h4>
              <p>{d.pro}</p>
              <a href={MOBILE_PRO_URL} className="link">{d.proButton}</a>
            </div>
            <p className="small">{d.mobileNote}</p>
            <div id="escanear">
              <h4>{d.scan} <span className="tag next">{d.scanBadge}</span></h4>
              <p>{d.scanText}</p>
              <p className="links">
                <a href={SCAN_APK_URL} className="link">{d.scanButton}</a>
                <a href={SCAN_INFO_URL} className="link">{d.scanInfo}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  const { t, lang } = useI18n();

  // La página se pinta después de cargar: el navegador ya no salta solo a la sección del enlace.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a href="#contenido" className="skip">{t.skip}</a>
      <Anchors ids={['inicio']} />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <section className="hero wrap">
          <h1>{t.hero.title}</h1>
          <div className="hero-text">
            <p>{t.hero.text}</p>
            <div>
              <a href={DOWNLOAD_URL_WINDOWS} className="button">{t.hero.download}</a>
              <p className="small">{t.hero.note}</p>
            </div>
          </div>
          <Anchors ids={['oficios', 'features']} />
          <TradePicker />
        </section>

        <section className="results" aria-labelledby="t-resultados">
          <Anchors ids={['resultados', 'video']} />
          <h2 id="t-resultados" className="hidden">{t.results.title}</h2>
          <ul>
            {RESULTS.map((name, i) => (
              <li key={name}>
                <img src={`/assets/web/res-${name}.webp`} alt="" loading="lazy" width="640" height="454" />
                <span>{t.results.items[i]}</span>
              </li>
            ))}
          </ul>
          <p className="small wrap">{t.results.note}</p>
        </section>

        <section className="band" aria-labelledby="t-ahora">
          <Anchors ids={['ahora', 'workflow']} />
          <div className="wrap">
            <h2 id="t-ahora">{t.now.title}</h2>
            <div className="columns">
              <div>
                <Tag available />
                <h3>{t.now.today}</h3>
                <ul>{t.now.todayItems.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <Tag available={false} />
                <h3>{t.now.next}</h3>
                <ul>{t.now.nextItems.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap space" aria-labelledby="t-modulos">
          <Anchors ids={['modulos']} />
          <h2 id="t-modulos">{t.modules.title}</h2>
          {MODULE_GROUPS.map((g) => (
            <div className="group" key={g.image}>
              <div>
                <h3>{g.title[lang]}</h3>
                <ul>
                  {g.modules.map((m) => (
                    <li key={m.id}>
                      <img src={`/assets/web/icons/${m.id}.svg`} alt="" width="42" height="42" loading="lazy" />
                      <div>
                        <h4>{m.name} <Tag available={m.available} /></h4>
                        <p>{m.text[lang]}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <Picture name={g.image} alt={g.alt[lang]} size={g.size} mobileSize={g.mobileSize} />
            </div>
          ))}
          <div className="library">
            <div>
              <h4>Library <Tag available /></h4>
              <p>{t.modules.library}</p>
            </div>
            <img src="/assets/web/library.webp" alt={t.modules.libraryAlt} width="900" height="560" loading="lazy" />
          </div>
        </section>

        <section className="ai" aria-labelledby="t-ia">
          <Anchors ids={['ia']} />
          <div className="wrap half">
            <div>
              <Tag available={false} />
              <h2 id="t-ia">{t.ai.title}</h2>
              {t.ai.text.map((x) => <p key={x}>{x}</p>)}
            </div>
            <img src="/assets/web/ia.webp" alt={t.ai.alt} width="824" height="472" loading="lazy" />
          </div>
        </section>

        <section className="files" aria-labelledby="t-archivos">
          <Anchors ids={['tus-archivos']} />
          <div className="wrap half">
            <h2 id="t-archivos">{t.files.title}</h2>
            <dl>
              {t.files.items.map(([title, text]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Downloads />

        <section className="wrap space license" aria-labelledby="t-licencia">
          <Anchors ids={['licencia', 'contact', 'contacto']} />
          <div>
            <h2 id="t-licencia">{t.contact.title}</h2>
            <p>{t.contact.text}</p>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="footer">
        <span>{t.footer.copyright}</span>
<<<<<<< Updated upstream
        <a href="https://waicode.es">{t.footer.madeBy}</a>
=======
        <a href="/condiciones/">{t.footer.terms}</a>
        <a href="/privacidad/">{t.footer.privacy}</a>
>>>>>>> Stashed changes
        <a href={RELEASES_URL}>{t.footer.releases}</a>
      </footer>
    </>
  );
}
