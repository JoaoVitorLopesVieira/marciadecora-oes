import { useState } from "react";
import { Flower2 } from "lucide-react";

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = "",
  priority = false,
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F0E8] via-[#E8D8CA] to-[#DFCBB8] p-6 text-center text-[#49382F] ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A46D]/50 bg-[#FFFFFF]/70">
          <Flower2 className="h-5 w-5 text-[#C5A46D]" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <span className="font-serif text-base font-medium tracking-wide text-[#49382F]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
