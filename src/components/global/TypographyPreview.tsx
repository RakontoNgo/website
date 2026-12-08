'use client';

import { useEffect, useState } from 'react';

const options = [
  { id: 'original', label: 'A · Original' },
  { id: 'editorial', label: 'B · Editorial' },
  { id: 'contemporary', label: 'C · Contemporary' },
];

export default function TypographyPreview() {
  const [choice, setChoice] = useState('contemporary');

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('typography');
    if (requested && options.some((option) => option.id === requested)) {
      setChoice(requested);
      sessionStorage.setItem('rakonto-type-preview', requested);
      return;
    }
    const saved = sessionStorage.getItem('rakonto-type-preview');
    if (saved && options.some((option) => option.id === saved)) setChoice(saved);
  }, []);

  useEffect(() => {
    document.body.dataset.typography = choice;
  }, [choice]);

  return (
    <aside aria-label="Typography preview" className="fixed bottom-3 left-3 right-3 sm:right-auto z-[9999] bg-background border border-primary shadow-lg p-3 font-sans text-xs">
      <p className="mb-2 font-bold text-primary">Typography lab · Preview only</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={choice === option.id}
            className={`border border-primary px-3 py-2 ${choice === option.id ? 'bg-primary text-white' : 'text-primary'}`}
            onClick={() => {
              setChoice(option.id);
              sessionStorage.setItem('rakonto-type-preview', option.id);
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
