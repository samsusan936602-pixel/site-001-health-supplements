'use client';

import Image, { type ImageProps } from 'next/image';
import { useEffect, useState } from 'react';

export function ResilientImage({ onError, src, unoptimized, ...props }: ImageProps) {
  const [useOriginal, setUseOriginal] = useState(false);
  const isShopifyImage = typeof src === 'string' && src.startsWith('https://cdn.shopify.com/');

  useEffect(() => {
    setUseOriginal(false);
  }, [src]);

  return (
    <Image
      {...props}
      src={src}
      unoptimized={unoptimized || useOriginal}
      onError={(event) => {
        if (isShopifyImage && !useOriginal) setUseOriginal(true);
        onError?.(event);
      }}
    />
  );
}
