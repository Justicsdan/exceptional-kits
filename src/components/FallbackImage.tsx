"use client";

import { useEffect, useState } from "react";
import Image, { type ImageProps } from "next/image";

// Photos with people: always shown whole, never cropped. Add file names here.
const PEOPLE_PHOTOS = ["review-23-cacef7", "review-13-4eb26e", "hero-security-duo", "school-children-uniform"];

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

  const isPeoplePhoto = PEOPLE_PHOTOS.some((n) => currentSrc.includes(n));
  const mergedClassName = [
    props.className ?? "",
    isPeoplePhoto ? "!object-contain !object-center" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Image
      {...props}
      className={mergedClassName}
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
