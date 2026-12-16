import React, { useState, useEffect } from 'react';

export function ImageWithFallback({
  src,
  fallbackSrc = '/assets/images/banana-leaf-feasts/sadhya-leaf.jpg',
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  ...rest
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setErrored(false);
  }, [src]);

  const handleError = () => {
    if (!errored && currentSrc !== fallbackSrc) {
      setErrored(true);
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={handleError}
      className={className}
      {...rest}
    />
  );
}
