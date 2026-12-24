import { useState, type FormEvent } from 'react';
import { useI18n } from '@/i18n/context';
import { CONTACT_ENDPOINT } from '@/config/contact';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const { t } = useI18n();
  const c = t.contact;
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_honey')) return; // bots
    setStatus('sending');
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === 'false' || json.success === false) throw new Error(json.message || res.statusText);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') return <p className="form-sent" role="status">{c.sent}</p>;

  return (
    <form onSubmit={onSubmit} className="form">
      {/* Configuración de FormSubmit */}
      <input type="hidden" name="_subject" value="PhootFlow · Nueva solicitud desde phootflow.com" />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />

      <label>
        <span>{c.name} *</span>
        <input name="name" required minLength={3} maxLength={120} autoComplete="name" />
      </label>
      <label>
        <span>{c.email} *</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label>
        <span>{c.phone} *</span>
        <input name="telefono" type="tel" required autoComplete="tel" inputMode="tel" pattern="\+?[0-9 ]{9,20}" title={c.phoneHint} />
      </label>
      <label>
        <span>{c.reason} *</span>
        <select name="motivo">
          {c.reasons.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <label className="wide">
        <span>{c.message} ({c.optional})</span>
        <textarea name="message" rows={4} maxLength={4000} placeholder={c.messageHint} />
      </label>
      <label className="wide check">
        <input type="checkbox" name="consentimiento" value="Sí" required />
        <span>{c.consent} *</span>
      </label>
      <p className="wide small">{c.required}</p>
      {status === 'error' && <p className="wide form-error" role="alert">{c.error}</p>}
      <button type="submit" className="button wide" disabled={status === 'sending'}>
        {status === 'sending' ? c.sending : c.send}
      </button>
    </form>
  );
}
