import Image from "next/image";

export type AvatarType = "person" | "logo";

interface ClientAvatarProps {
  src: string;
  alt: string;
  type?: AvatarType;
  size?: number;
}

export function ClientAvatar({
  src,
  alt,
  type = "person",
  size = 88,
}: ClientAvatarProps) {
  if (type === "logo") {
    return (
      <div
        className="shrink-0 flex items-center justify-center bg-white border-2 border-[#e6ebf3] rounded-xl shadow-sm overflow-hidden"
        style={{ width: size, height: size }}
      >
        <Image
          src={src}
          alt={alt}
          width={size - 24}
          height={size - 24}
          className="object-contain max-w-[70%] max-h-[70%] w-auto h-auto"
        />
      </div>
    );
  }

  return (
    <div
      className="shrink-0 rounded-full overflow-hidden border-[3px] border-white shadow-md ring-2 ring-[#eef3ff] bg-[#eef3ff]"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}
