import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useModal } from '../hooks/useModal.js';
import { InfoIcon } from './Icons.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      <p className="field__error" id={`${id}-error`} role={error ? 'alert' : undefined}>
        {error || '\u00a0'}
      </p>
    </div>
  );
}

export default function RegisterModal({ open, onClose, events, content }) {
  const { dialogRef, titleId, descriptionId, close } = useModal(open, onClose);

  const [values, setValues] = useState({
    name: '',
    email: '',
    college: '',
    event: '',
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const next = {};
    if (!values.name.trim()) next.name = 'Enter your full name.';
    else if (values.name.trim().length < 2) next.name = 'Name must be at least 2 characters.';

    if (!values.email.trim()) next.email = 'Enter your email address.';
    else if (!EMAIL_PATTERN.test(values.email.trim()))
      next.email = 'Enter a valid email address, for example name@college.edu.';

    if (!values.college.trim()) next.college = 'Enter your college name.';

    if (!values.event) next.event = 'Select the event you want to register for.';
    return next;
  }, [values]);

  const hasErrors = Object.keys(errors).length > 0;
  const showError = (field) => (touched[field] || submitted ? errors[field] : undefined);

  const update = (field) => (event) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const blur = (field) => () => setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors) {
      const firstInvalid = dialogRef.current?.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
    }
  };

  if (!open) return null;

  return createPortal(
    <div className="modal-layer" role="presentation">
      <div className="modal-layer__scrim" onClick={close} aria-hidden="true" />
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="modal__bar">
          <span className="modal__eyebrow">Technoholic 6.0</span>
          <button type="button" className="icon-btn icon-btn--ghost" onClick={close}>
            <span className="visually-hidden">Close registration dialog</span>
            <span aria-hidden="true">&times;</span>
          </button>
        </div>

        <h2 className="modal__title" id={titleId}>
          {content.title}
        </h2>
        <p className="modal__desc" id={descriptionId}>
          {content.description}
        </p>

        <form className="modal__form" noValidate onSubmit={handleSubmit}>
          <Field id="reg-name" label="Full name" error={showError('name')}>
            <input
              id="reg-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={update('name')}
              onBlur={blur('name')}
              aria-invalid={Boolean(showError('name'))}
              aria-describedby="reg-name-error"
              className={showError('name') ? 'is-invalid' : undefined}
              data-autofocus
            />
          </Field>

          <Field id="reg-email" label="Email address" error={showError('email')}>
            <input
              id="reg-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={update('email')}
              onBlur={blur('email')}
              aria-invalid={Boolean(showError('email'))}
              aria-describedby="reg-email-error"
              className={showError('email') ? 'is-invalid' : undefined}
            />
          </Field>

          <Field id="reg-college" label="College" error={showError('college')}>
            <input
              id="reg-college"
              name="college"
              type="text"
              autoComplete="organization"
              value={values.college}
              onChange={update('college')}
              onBlur={blur('college')}
              aria-invalid={Boolean(showError('college'))}
              aria-describedby="reg-college-error"
              className={showError('college') ? 'is-invalid' : undefined}
            />
          </Field>

          <Field id="reg-event" label="Event" error={showError('event')}>
            <select
              id="reg-event"
              name="event"
              value={values.event}
              onChange={update('event')}
              onBlur={blur('event')}
              aria-invalid={Boolean(showError('event'))}
              aria-describedby="reg-event-error"
              className={showError('event') ? 'is-invalid' : undefined}
            >
              <option value="">Select an event</option>
              {events.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title} \u2014 {item.tagline}
                </option>
              ))}
            </select>
          </Field>

          <p className="modal__notice">
            <InfoIcon width="16" height="16" aria-hidden="true" />
            <span>{content.notice}</span>
          </p>

          {submitted && !hasErrors ? (
            <p className="modal__success" role="status">
              Details look good. This preview form does not submit or store your information.
            </p>
          ) : null}

          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn btn--lime">
              Submit <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
