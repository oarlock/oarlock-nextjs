import Image from "next/image";
import { ClientAvatar, type AvatarType } from "@/components/ui/ClientAvatar";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  avatarType?: AvatarType;
  company?: string;
}

export function TestimonialCard({
  quote,
  author,
  role,
  avatar,
  avatarType = "person",
  company,
}: TestimonialCardProps) {
  return (
    <div className="relative max-w-3xl mx-auto px-2 sm:px-6">
      {/* Quote icon */}
      <div className="absolute top-0 left-2 sm:left-4 z-20">
        <Image
          src="/icons/testimonial.png"
          alt=""
          width={56}
          height={56}
          className="drop-shadow-md w-12 h-12 sm:w-14 sm:h-14"
          aria-hidden="true"
        />
      </div>

      <div className="bg-white rounded-xl card-shadow pt-10 sm:pt-12 pb-6 sm:pb-8 px-5 sm:px-8 relative z-10 mt-5 sm:mt-6">
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
          {/* Client avatar — person photo or company logo */}
          <div className="flex justify-center sm:justify-start sm:pt-1">
            <ClientAvatar
              src={avatar}
              alt={company ?? author}
              type={avatarType}
              size={88}
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-gotham-book text-brand text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
              &ldquo;{quote}&rdquo;
            </p>
            <h6 className="font-gotham-medium text-brand text-base sm:text-lg">
              {author}
            </h6>
            {company && (
              <p className="font-gotham-black text-brand text-sm mt-0.5">
                {company}
              </p>
            )}
            <p className="font-gotham-book text-brand/60 text-xs sm:text-sm mt-1">
              {role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
