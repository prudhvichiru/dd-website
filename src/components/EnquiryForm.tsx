import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from 'react';
import { locations, settings } from '../data/site';
import { Link } from './Links';

export interface Field {
  name: string;
  label: ReactNode;
  type?: 'text' | 'email' | 'tel' | 'select' | 'area' | 'radio' | 'checks' | 'consent';
  required?: boolean;
  half?: boolean;
  /** Shows radio options as large cards. */
  cards?: boolean;
  hint?: string;
  error?: string;
  options?: (string | [value: string, detail: string])[];
  auto?: string;
  pattern?: string;
  mode?: 'numeric';
  rows?: number;
  /** Only asked after a certain answer, written as 'Question name=Answer'. */
  when?: string;
}
interface Section {
  title: string;
  short?: string;
  intro?: string;
  fields: Field[];
  /** Asks which clinic, once there is more than one. */
  clinic?: boolean;
  /** Lists the answers so far. */
  summary?: boolean;
}
interface EnquiryFormProps {
  id: string;
  sections: Section[];
  submit: string;
  sent: string;
  stepped?: boolean;
}

type Answer = [question: string, answer: string];
type Message = { kind: 'invalid'; items: { id: string; text: string }[] } | { kind: 'failed' } | null;
type Outcome = { title: string; text: string; answers?: Answer[] } | null;

const clinicField: Field = {
  name: 'Clinic',
  label: 'Which clinic?',
  type: 'select',
  required: true,
  options: locations.map((l) => l.name),
};
const isGroup = (f: Field) => f.type === 'radio' || f.type === 'checks';
const fieldId = (formId: string, f: Field) => `${formId}-${f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
/** The first control in a field, which is where an error link should lead. */
const controlId = (formId: string, f: Field) => fieldId(formId, f) + (isGroup(f) ? '-0' : '');

export function ConsentText({ what }: { what: string }) {
  return (
    <>
      {`I agree to Dementia Diagnostics using these details to ${what}. I have read the `}<Link to="privacy-policy">Privacy Policy</Link>.
    </>
  );
}

function Summary({ answers }: { answers: Answer[] }) {
  return (
    <dl className="summary">
      {answers
        .filter(([q]) => !/consent/i.test(q))
        .map(([q, a]) => (
          <div key={q}>
            <dt>{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
    </dl>
  );
}

function FormField({ formId, field: f, error, off }: { formId: string; field: Field; error?: string; off: boolean }) {
  const id = fieldId(formId, f);
  const errorId = `${controlId(formId, f)}-e`;
  const optional = f.required ? null : (
    <>
      {' '}
      <span className="opt">(optional)</span>
    </>
  );
  const hint = f.hint && (
    <p className="hint" id={`${id}-h`}>
      {f.hint}
    </p>
  );
  const problem = error && (
    <p className="err" id={errorId}>
      {error}
    </p>
  );
  const invalid = error ? ' invalid' : '';

  if (isGroup(f)) {
    const type = f.type === 'radio' ? 'radio' : 'checkbox';
    return (
      <fieldset className={`field ${f.cards ? 'cards' : 'choices'}${invalid}`} hidden={off} aria-describedby={error ? errorId : undefined}>
        <legend>
          {f.label}
          {optional}
        </legend>
        {hint}
        {problem}
        <div className="options">
          {f.options?.map((option, i) => {
            const [value, detail] = Array.isArray(option) ? option : [option];
            return (
              <label className="option" key={value}>
                <input type={type} name={f.name} value={value} id={`${id}-${i}`} required={type === 'radio' && f.required} disabled={off} />
                <span>
                  <b>{value}</b>
                  {detail && <small>{detail}</small>}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    );
  }

  const common = {
    id,
    name: f.name,
    disabled: off,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [f.hint && `${id}-h`, error && errorId].filter(Boolean).join(' ') || undefined,
  };
  if (f.type === 'consent') {
    return (
      <div className={`field consent${invalid}`} hidden={off}>
        {problem}
        <label className="option">
          <input type="checkbox" value="Yes" required {...common} />
          <span>{f.label}</span>
        </label>
      </div>
    );
  }
  const control = { ...common, required: f.required, autoComplete: f.auto };
  return (
    <div className={`field${f.half ? ' half' : ''}${invalid}`} hidden={off}>
      <label htmlFor={id}>
        {f.label}
        {optional}
      </label>
      {hint}
      {problem}
      {f.type === 'select' ? (
        <select {...control}>
          <option value="">Please choose</option>
          {f.options?.map((o) => (
            <option key={String(o)}>{o}</option>
          ))}
        </select>
      ) : f.type === 'area' ? (
        <textarea {...control} rows={f.rows ?? 5} />
      ) : (
        <input type={f.type ?? 'text'} {...control} pattern={f.pattern} inputMode={f.mode} />
      )}
    </div>
  );
}

const controls = (form: HTMLFormElement, name: string) =>
  [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input,select,textarea')].filter(
    (c) => c.name === name,
  );
const isChecked = (form: HTMLFormElement, name: string, value?: string) =>
  controls(form, name).some((c) => c instanceof HTMLInputElement && c.checked && (value === undefined || c.value === value));

function isRealDate(value: string) {
  const [day, month, year] = value.split(/[/.-]/).map(Number);
  const date = new Date(year, month - 1, day);
  return date.getDate() === day && date.getMonth() === month - 1 && year > 1890 && date <= new Date();
}
/** The question this one depends on has been answered the right way. */
function applies(form: HTMLFormElement, f: Field) {
  if (!f.when) return true;
  const [name, value] = f.when.split('=');
  return isChecked(form, name, value);
}
/** What is wrong with an answer, or an empty string. */
function problemWith(form: HTMLFormElement, f: Field) {
  if (!applies(form, f)) return '';
  if (isGroup(f)) return f.required && !isChecked(form, f.name) ? f.error || 'Choose an answer.' : '';
  const [control] = controls(form, f.name);
  if (!control) return '';
  if (!control.checkValidity() || (control.required && control.type !== 'checkbox' && !control.value.trim()))
    return f.error || 'Check this answer.';
  if (/date of birth/i.test(f.name) && control.value && !isRealDate(control.value)) return f.error || 'Check this answer.';
  return '';
}
function readAnswers(form: HTMLFormElement) {
  const answers = new Map<string, string>();
  new FormData(form).forEach((value, question) => {
    const text = String(value);
    if (question === 'website' || !text.trim()) return;
    const earlier = answers.get(question);
    answers.set(question, earlier === undefined ? text : `${earlier}, ${text}`);
  });
  return [...answers];
}
function focusOn(ref: RefObject<HTMLElement | null>) {
  ref.current?.focus({ preventScroll: true });
  ref.current?.scrollIntoView({ block: 'start' });
}

export function EnquiryForm({ id, sections: given, submit, sent, stepped = false }: EnquiryFormProps) {
  const sections = given.map((s) => (s.clinic && locations.length > 1 ? { ...s, fields: [clinicField, ...s.fields] } : s));
  const allFields = sections.flatMap((s) => s.fields);
  const last = sections.length - 1;

  const form = useRef<HTMLFormElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const outcomeBox = useRef<HTMLDivElement>(null);
  const headings = useRef<(HTMLHeadingElement | null)[]>([]);
  const moved = useRef(false);

  // Until JavaScript is running, every question stays visible
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0);
  const [asked, setAsked] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<Message>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [sending, setSending] = useState(false);

  const updateAsked = () => {
    if (form.current) setAsked(allFields.filter((f) => f.when && applies(form.current!, f)).map((f) => f.name));
  };
  useEffect(() => {
    updateAsked();
    setReady(true);
  }, []);

  // Once an answer has been marked wrong, check it again whenever it is changed
  useEffect(() => {
    const el = form.current!;
    const onChange = (e: Event) => {
      updateAsked();
      const name = (e.target as HTMLInputElement).name;
      const field = allFields.find((f) => f.name === name);
      if (field) setErrors((old) => (old[name] ? { ...old, [name]: problemWith(el, field) } : old));
    };
    el.addEventListener('change', onChange);
    return () => el.removeEventListener('change', onChange);
  });

  useEffect(() => {
    if (message) {
      box.current?.focus();
      box.current?.scrollIntoView({ block: 'start' });
    }
  }, [message]);
  useEffect(() => {
    if (outcome) focusOn(outcomeBox);
  }, [outcome]);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    headings.current[step]?.focus({ preventScroll: true });
    form.current?.scrollIntoView({ block: 'start' });
  }, [step]);

  function goTo(next: number) {
    if (sections[next].summary) setAnswers(readAnswers(form.current!));
    moved.current = true;
    setMessage(null);
    setStep(next);
  }
  function isValid(fields: Field[]) {
    const found = fields.map((f) => [f, problemWith(form.current!, f)] as const);
    const wrong = found.filter(([, text]) => text);
    setErrors((old) => ({ ...old, ...Object.fromEntries(found.map(([f, text]) => [f.name, text])) }));
    setMessage(wrong.length ? { kind: 'invalid', items: wrong.map(([f, text]) => ({ id: controlId(id, f), text })) } : null);
    return !wrong.length;
  }
  const next = () => {
    if (isValid(sections[step].fields)) goTo(step + 1);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    if (stepped && step < last) return next();
    if (!isValid(stepped ? sections[step].fields : allFields)) return;
    if (new FormData(el).get('website')) return; // hidden field, only filled by spam bots
    const given = readAnswers(el);
    const endpoint = el.dataset.endpoint;
    if (!endpoint) {
      setOutcome({
        title: 'Your answers have not been sent',
        text: 'Everything is filled in correctly, but online sending is not switched on for this website yet. The clinic has not received these details.',
        answers: given,
      });
      return;
    }
    setSending(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ form: id, answers: Object.fromEntries(given) }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setOutcome({ title: 'Sent', text: sent });
      el.reset();
    } catch {
      setMessage({ kind: 'failed' });
    } finally {
      setSending(false);
    }
  }
  function backToForm() {
    setOutcome(null);
    requestAnimationFrame(() => form.current?.scrollIntoView());
  }

  const inSteps = stepped && ready;
  return (
    <>
      <form
        id={id}
        className={stepped ? 'form stepped' : 'form'}
        ref={form}
        noValidate
        method="post"
        data-endpoint={settings.formEndpoint}
        hidden={!!outcome}
        onSubmit={onSubmit}
      >
        {!settings.formEndpoint && (
          <p className="form-status">
            <strong>Online sending is not switched on yet.</strong> You can try this form, but the clinic will not receive your answers.
            Please do not enter real health information.
          </p>
        )}
        <div className="errors" role="alert" tabIndex={-1} hidden={!message} ref={box}>
          {message?.kind === 'invalid' && (
            <>
              <h3>{message.items.length === 1 ? 'Please check one answer' : `Please check ${message.items.length} answers`}</h3>
              <ul>
                {message.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(item.id)?.focus();
                      }}
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {message?.kind === 'failed' && (
            <>
              <h3>We could not send this</h3>
              <p>Your answers are still here. Check your internet connection and try again.</p>
            </>
          )}
        </div>
        {stepped && (
          <ol className="progress" aria-label="Progress">
            {sections.map((s, i) => (
              <li key={s.title} className={i < step ? 'done' : undefined} aria-current={i === step ? 'step' : undefined}>
                <span>{i + 1}</span> {s.short}
              </li>
            ))}
          </ol>
        )}
        {sections.map((s, i) => (
          <section className="form-section" key={s.title} hidden={inSteps && i !== step}>
            <h3
              tabIndex={-1}
              ref={(el) => {
                headings.current[i] = el;
              }}
            >
              {s.title}
            </h3>
            {s.intro && <p className="section-intro">{s.intro}</p>}
            <div className="fields">
              {s.clinic && locations.length === 1 && <input type="hidden" name="Clinic" value={locations[0].name} />}
              {s.summary && <Summary answers={answers} />}
              {s.fields.map((f) => (
                <FormField key={f.name} formId={id} field={f} error={errors[f.name]} off={ready && !!f.when && !asked.includes(f.name)} />
              ))}
            </div>
          </section>
        ))}
        <p className="trap" aria-hidden="true">
          <label>
            Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </p>
        <div className="form-actions">
          {stepped && (
            <>
              <button type="button" className="btn btn-outline" data-back hidden={!inSteps || step === 0} onClick={() => goTo(step - 1)}>
                Back
              </button>
              <button type="button" className="btn btn-primary" data-next hidden={!inSteps || step === last} onClick={next}>
                Continue
              </button>
            </>
          )}
          <button type="submit" className="btn btn-primary" hidden={inSteps && step !== last} disabled={sending}>
            {sending ? 'Sending' : submit}
          </button>
        </div>
        <noscript>
          <p>
            This form needs JavaScript to send. Please turn it on, or visit the <Link to="contact-us">contact page</Link>.
          </p>
        </noscript>
      </form>
      {outcome && (
        <div className="result" tabIndex={-1} ref={outcomeBox}>
          <h3>{outcome.title}</h3>
          <p>{outcome.text}</p>
          {outcome.answers && (
            <>
              <Summary answers={outcome.answers} />
              <div className="form-actions">
                <button type="button" className="btn btn-dark" onClick={() => window.print()}>
                  Print a copy
                </button>
                <button type="button" className="btn btn-outline" onClick={backToForm}>
                  Go back to the form
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
