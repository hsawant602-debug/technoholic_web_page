import { createPortal } from 'react-dom';
import { useModal } from '../hooks/useModal.js';
import { UsersIcon, CloseIcon } from './Icons.jsx';

/** Shared dialog wrapper used by the event "Details" buttons. */
export default function EventDetailsModal({ event, onClose }) {
  const open = Boolean(event);
  const { dialogRef, titleId, descriptionId, close } = useModal(open, onClose);

  if (!event) return null;

  return createPortal(
    <div className="modal-layer" role="presentation">
      <div className="modal-layer__scrim" onClick={close} aria-hidden="true" />
      <div
        className="modal modal--event"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="modal__bar">
          <span className="modal__eyebrow">Technoholic 6.0 &middot; Event</span>
          <button
            type="button"
            className="icon-btn icon-btn--ghost"
            onClick={close}
            data-autofocus
          >
            <span className="visually-hidden">Close {event.title} details</span>
            <CloseIcon width="20" height="20" />
          </button>
        </div>

        <h2 className="modal__title modal__title--event" id={titleId}>
          {event.title}
        </h2>

        <div id={descriptionId}>
          <p className="modal__tagline">{event.tagline}</p>
          <p className="modal__participants">
            <UsersIcon width="26" height="26" />
            <span>
              No. of Participants: <strong>{event.participants}</strong>
            </span>
          </p>
        </div>

        <div className="modal__actions">
          <button type="button" className="btn btn--lime" onClick={close}>
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
