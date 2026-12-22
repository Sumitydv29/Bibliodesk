import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { LLMS_TXT_CONTENT } from '../data/editorialData';

interface LlmsTxtModalProps {
  open: boolean;
  onClose: () => void;
}

export function LlmsTxtModal({ open, onClose }: LlmsTxtModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(LLMS_TXT_CONTENT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="llms-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface-card border border-border rounded-[12px] overflow-hidden shadow-xl flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-border bg-surface-sidebar flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <h2
              id="llms-modal-title"
              className="font-headline text-lg font-semibold text-on-surface"
            >
              llms.txt Index
            </h2>
            <p className="text-xs text-text-secondary">
              Plain-text site manifest summarizing BiblioDesk guides, verdicts, and FAQ routes.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-border bg-surface-card text-xs font-medium text-on-surface hover:border-border-strong cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-available" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy text</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close llms.txt dialog"
              className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] border border-border bg-surface-card text-on-surface hover:bg-surface-subtle cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="p-6 overflow-auto bg-surface">
          <pre className="font-mono text-xs leading-relaxed text-on-surface-subtle whitespace-pre-wrap">
            {LLMS_TXT_CONTENT}
          </pre>
        </div>
      </div>
    </div>
  );
}
