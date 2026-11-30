"use client";

import { useEffect, useState } from "react";
import Image, { type ImageProps } from "next/image";

// Photos with people: always shown whole, never cropped. Add file names here.
const PEOPLE_PHOTOS = ["review-23-cacef7"];

type FallbackImageProps = Omit<ImageProps, "src"> & {
  src: string;
  fallbackSrc: string;
};

export default function FallbackImage({
  src,
  fallbackSrc,
  alt,
  onError,
  ...props
}: FallbackImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <Image
      {...props}
      className={
        PEOPLE_PHOTOS.some((n) => currentSrc.includes(n))
          ? `${props.className ?? ""} object-contain! object-center!`
          : props.className
      }
      src={currentSrc}
      alt={alt}
      onError={(e) => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
        onError?.(e);
      }}
    />
  );
}
