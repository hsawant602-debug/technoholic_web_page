import { useCallback, useEffect, useId, useRef } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Shared behaviour for accessible dialogs: focus moves in on open, Tab is
 * trapped inside, Escape closes, and focus returns to the control that opened
 * the dialog. The dialog renders through a portal into <body>.
 */
export function useModal(open, onClose) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return undefined;

    openerRef.current = document.activeElement;
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    const dialog = dialogRef.current;
    const focusables = () =>
      dialog
        ? Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
            (el) => el.offsetWidth > 0 || el.offsetHeight > 0,
          )
        : [];

    const target = dialog?.querySelector('[data-autofocus]') ?? focusables()[0] ?? dialog;
    target?.focus?.();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      body.style.overflow = previousOverflow;
      const opener = openerRef.current;
      if (opener && typeof opener.focus === 'function') opener.focus();
    };
  }, [open, onClose]);

  const close = useCallback(
    (event) => {
      event?.preventDefault?.();
      onClose();
    },
    [onClose],
  );

  return { dialogRef, titleId, descriptionId, close };
}
