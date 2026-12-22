import type { BookReview } from '../data/editorialData';

interface ArchivalBookCoverProps {
  variant: BookReview['coverVariant'];
  title: string;
  author: string;
  alt?: string;
  size?: 'sm' | 'lg';
  className?: string;
}

const COVER_STYLES: Record<
  BookReview['coverVariant'],
  {
    bg: string;
    text: string;
    muted: string;
    rule: string;
    accent: string;
    editionTag: string;
  }
> = {
  'clean-architecture': {
    bg: 'bg-[#FAF5E9]',
    text: 'text-[#2C221A]',
    muted: 'text-[#6B5B4E]',
    rule: 'border-[#CBBBA0]',
    accent: '#7C2D12',
    editionTag: 'Architecture',
  },
  ddia: {
    bg: 'bg-[#25302D]',
    text: 'text-[#FAF6EB]',
    muted: 'text-[#C8C0AE]',
    rule: 'border-[#455651]',
    accent: '#D97706',
    editionTag: 'Systems',
  },
  'everyday-things': {
    bg: 'bg-[#7C2D12]',
    text: 'text-[#FAF6EB]',
    muted: 'text-[#EAD7C3]',
    rule: 'border-[#9F4B2C]',
    accent: '#F4ECD8',
    editionTag: 'Design',
  },
  dune: {
    bg: 'bg-[#C4823E]',
    text: 'text-[#22170E]',
    muted: 'text-[#4A3018]',
    rule: 'border-[#9E652B]',
    accent: '#2C221A',
    editionTag: 'Fiction',
  },
};

function CoverMotif({
  variant,
  accent,
  size,
}: {
  variant: BookReview['coverVariant'];
  accent: string;
  size: 'sm' | 'lg';
}) {
  const dim = size === 'lg' ? 112 : 46;

  if (variant === 'clean-architecture') {
    return (
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="mx-auto"
      >
        <circle cx="60" cy="60" r="50" stroke="#2C221A" strokeWidth="1.25" strokeOpacity="0.35" />
        <circle cx="60" cy="60" r="37" stroke="#2C221A" strokeWidth="1.25" strokeOpacity="0.5" />
        <circle cx="60" cy="60" r="24" stroke={accent} strokeWidth="1.5" />
        <circle cx="60" cy="60" r="10" fill={accent} />
        <line x1="10" y1="60" x2="29" y2="60" stroke={accent} strokeWidth="1.25" />
        <line x1="91" y1="60" x2="110" y2="60" stroke={accent} strokeWidth="1.25" />
      </svg>
    );
  }

  if (variant === 'ddia') {
    return (
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="mx-auto"
      >
        <line x1="24" y1="30" x2="60" y2="54" stroke="#FAF6EB" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="96" y1="30" x2="60" y2="54" stroke="#FAF6EB" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="60" y1="54" x2="30" y2="92" stroke={accent} strokeOpacity="0.85" strokeWidth="1.4" />
        <line x1="60" y1="54" x2="90" y2="92" stroke={accent} strokeOpacity="0.85" strokeWidth="1.4" />
        <line x1="30" y1="92" x2="90" y2="92" stroke="#FAF6EB" strokeOpacity="0.35" strokeWidth="1.1" />
        <circle cx="24" cy="30" r="6" fill="#FAF6EB" fillOpacity="0.85" />
        <circle cx="96" cy="30" r="6" fill="#FAF6EB" fillOpacity="0.85" />
        <circle cx="60" cy="54" r="9" fill={accent} />
        <circle cx="30" cy="92" r="6" stroke={accent} strokeWidth="2" fill="#25302D" />
        <circle cx="90" cy="92" r="6" stroke={accent} strokeWidth="2" fill="#25302D" />
      </svg>
    );
  }

  if (variant === 'everyday-things') {
    return (
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="mx-auto"
      >
        <rect x="26" y="18" width="68" height="84" rx="4" stroke={accent} strokeOpacity="0.65" strokeWidth="1.5" />
        <circle cx="76" cy="60" r="7" fill={accent} />
        <rect x="40" y="56" width="32" height="8" rx="4" fill={accent} fillOpacity="0.85" />
        <line x1="26" y1="36" x2="94" y2="36" stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
        <line x1="26" y1="84" x2="94" y2="84" stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="mx-auto"
    >
      <circle cx="60" cy="48" r="24" fill={accent} fillOpacity="0.18" />
      <circle cx="60" cy="48" r="14" stroke={accent} strokeWidth="1.4" />
      <path d="M8 82 Q36 58 64 78 T112 72" stroke={accent} strokeWidth="2" fill="none" />
      <path d="M8 94 Q42 74 74 90 T112 86" stroke={accent} strokeWidth="1.3" strokeOpacity="0.6" fill="none" />
      <path d="M8 104 Q50 92 112 100" stroke={accent} strokeWidth="1" strokeOpacity="0.4" fill="none" />
    </svg>
  );
}

export function ArchivalBookCover({
  variant,
  title,
  author,
  alt,
  size = 'sm',
  className = '',
}: ArchivalBookCoverProps) {
  const s = COVER_STYLES[variant];
  const isLarge = size === 'lg';
  const label = alt ?? `${title} book cover by ${author}`;

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden select-none cloth-grain ${s.bg} ${s.text} ${className}`}
    >
      <div className="absolute inset-0 book-spine-crease pointer-events-none" />
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-between ${
          isLarge ? 'p-5 pl-6' : 'p-2.5 pl-3'
        }`}
      >
        <div
          className={`border-b ${s.rule} ${
            isLarge ? 'pb-2.5' : 'pb-1'
          } flex items-center justify-between gap-1`}
        >
          <span
            className={`font-mono tracking-wider uppercase ${s.muted} ${
              isLarge ? 'text-[10px]' : 'text-[6px]'
            }`}
          >
            {s.editionTag}
          </span>
          <span
            className={`font-mono ${s.muted} ${isLarge ? 'text-[10px]' : 'text-[6px]'}`}
          >
            BD
          </span>
        </div>

        <div className={isLarge ? 'py-4' : 'py-1'}>
          <CoverMotif variant={variant} accent={s.accent} size={size} />
        </div>

        <div className={`border-t ${s.rule} ${isLarge ? 'pt-3 flex flex-col gap-1' : 'pt-1 flex flex-col gap-0.5'}`}>
          <span
            className={`font-headline font-semibold leading-tight text-balance ${
              isLarge ? 'text-lg' : 'text-[9px] line-clamp-2'
            }`}
          >
            {title}
          </span>
          <span
            className={`${s.muted} ${
              isLarge ? 'text-xs font-medium' : 'text-[7px] truncate'
            }`}
          >
            {author}
          </span>
        </div>
      </div>
    </div>
  );
}
