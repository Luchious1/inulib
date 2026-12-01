import React, { useState } from 'react';
import { BookItem } from '../data/libraryData';

interface BookCoverProps {
  book: BookItem;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const PLATE_STYLES: Record<
  BookItem['plateTone'],
  { bg: string; border: string; titleColor: string; metaColor: string; rule: string }
> = {
  forest: {
    bg: 'bg-[#14532D]',
    border: 'border-[#0F3F22]',
    titleColor: 'text-white',
    metaColor: 'text-[#CBE4D3]',
    rule: 'border-white/25',
  },
  navy: {
    bg: 'bg-[#0F172A]',
    border: 'border-[#0A1120]',
    titleColor: 'text-white',
    metaColor: 'text-[#CBD5E1]',
    rule: 'border-white/20',
  },
  parchment: {
    bg: 'bg-[#F4F1EA]',
    border: 'border-[#DCD5C7]',
    titleColor: 'text-[#0F172A]',
    metaColor: 'text-[#475569]',
    rule: 'border-[#0F172A]/15',
  },
  slate: {
    bg: 'bg-[#1E293B]',
    border: 'border-[#0F172A]',
    titleColor: 'text-white',
    metaColor: 'text-[#CBD5E1]',
    rule: 'border-white/20',
  },
  bronze: {
    bg: 'bg-[#422B1D]',
    border: 'border-[#2E1D13]',
    titleColor: 'text-[#FAF8F5]',
    metaColor: 'text-[#E3D5CA]',
    rule: 'border-white/20',
  },
  charcoal: {
    bg: 'bg-[#262A2C]',
    border: 'border-[#181B1C]',
    titleColor: 'text-white',
    metaColor: 'text-[#CBD5E1]',
    rule: 'border-white/20',
  },
};

export const BookCover: React.FC<BookCoverProps> = ({
  book,
  className = '',
  size = 'md',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (book.coverImage && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F3F5F4] border border-[#E2E8E4] aspect-[3/4] ${className}`}
      >
        <img
          src={book.coverImage}
          alt={`Sampul buku ${book.title}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    );
  }

  const tone = PLATE_STYLES[book.plateTone];
  const padding = size === 'lg' ? 'p-6 sm:p-7' : size === 'sm' ? 'p-3.5' : 'p-5';
  const titleSize =
    size === 'lg'
      ? 'text-xl sm:text-2xl leading-snug'
      : size === 'sm'
      ? 'text-xs leading-snug'
      : 'text-base leading-snug';

  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden border ${tone.bg} ${tone.border} ${padding} flex flex-col justify-between select-none ${className}`}
      aria-label={`Sampul edisi tipografi ${book.title}`}
    >
      {/* Spine fold subtle shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/15 to-transparent pointer-events-none"
      />

      <div className={`relative z-10 border-b pb-2.5 ${tone.rule}`}>
        <p className={`text-[11px] font-mono tracking-wider uppercase truncate ${tone.metaColor}`}>
          {book.callNumber}
        </p>
      </div>

      <div className="relative z-10 my-auto py-3">
        <p className={`font-serif font-medium ${titleSize} ${tone.titleColor} line-clamp-4`}>
          {book.title}
        </p>
      </div>

      <div className={`relative z-10 border-t pt-2.5 ${tone.rule}`}>
        <p className={`text-xs truncate ${tone.metaColor}`}>{book.author}</p>
        <p className={`text-[11px] mt-0.5 tabular-nums opacity-80 ${tone.metaColor}`}>
          {book.publisher} · {book.year}
        </p>
      </div>
    </div>
  );
};
