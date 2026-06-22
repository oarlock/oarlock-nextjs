import Image from "next/image";

interface FounderCardProps {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export function FounderCard({ name, role, bio, image }: FounderCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden card-shadow hover:shadow-xl transition-shadow">
      <div className="relative h-56 sm:h-64 bg-[#eef3ff]">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </div>
      <div className="p-6 sm:p-8 -mt-4 relative">
        <h3 className="font-gotham-black text-brand text-xl sm:text-2xl mb-1">
          {name}
        </h3>
        <p className="font-gotham-medium text-blue text-sm mb-4">{role}</p>
        <p className="font-gotham-book text-brand/80 text-sm sm:text-base leading-relaxed">
          {bio}
        </p>
      </div>
    </div>
  );
}
