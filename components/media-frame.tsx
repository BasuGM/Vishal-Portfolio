import Image from "next/image";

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
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        style={{ objectPosition }}
      />
    </div>
  );
}
