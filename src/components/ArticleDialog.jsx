import React from 'react';
import { ModalShell } from './ModalShell';
import { DemoNotice } from './DemoNotice';
import { ImageWithFallback } from './ImageWithFallback';

export function ArticleDialog({ article, onClose }) {
  if (!article) return null;

  return (
    <ModalShell
      open={Boolean(article)}
      onClose={onClose}
      title={article.title}
      subtitle={`Journal ${article.number} • ${article.category}`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-5">
        <div className="aspect-[16/9] rounded-[8px] overflow-hidden border border-[#DED5C2]">
          <ImageWithFallback
            src={article.image}
            alt={article.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4 text-[15px] sm:text-base text-[#29322B] leading-relaxed">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <DemoNotice variant="ivory">
          General educational and demonstration content only. Consult a verified catering provider for actual event planning, commercial terms, and dietary arrangements.
        </DemoNotice>
      </div>
    </ModalShell>
  );
}
