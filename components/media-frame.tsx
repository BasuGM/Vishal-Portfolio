import Image from "next/image";

// next/image leaves `src` unchanged. Pages serves this site under a subpath,
// so public files need that prefix or the browser requests them from the domain root.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

function assetSrc(src: string) {
  if (!basePath || !src.startsWith("/") || src.startsWith("//")) return src;
  return `${basePath}${src}`;
}

type MediaFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
  priority?: boolean;
  className?: string;
};

export function MediaFrame({
  src,
  alt,
  width,
  height,
  objectPosition = "center center",
  priority = false,
  className,
}: MediaFrameProps) {
  return (
    <div className={className ? `work-media ${className}` : "work-media"}>
      <Image
        src={assetSrc(src)}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        style={{ objectPosition }}
      />
    </div>
  );
}
