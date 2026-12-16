import React from 'react';
import { BRAND } from '../config/brand';

export function DeveloperCredit() {
  return (
    <div className="developer-credit-bar py-4 px-4 text-center">
      <p className="developer-credit-line mx-auto">
        <span className="developer-credit-prefix">{BRAND.developer.prefix}</span>
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}
