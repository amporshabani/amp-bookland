"use client";

import Link from "next/link";
import Image from "next/image";
import { User, Languages, Building2 } from "lucide-react";
import { ROLE_MAP, UrlRole } from "../types";

interface CreatorCardProps {
  slug: string;
  fullName: string;
  bio?: string;
  imageUrl?: string;
  role: "author" | "translator" | "publisher";
  booksCount?: number;
}

export function CreatorCard({ slug, fullName, bio, imageUrl, role, booksCount }: CreatorCardProps) {
  const urlRole =
    (Object.keys(ROLE_MAP) as Array<keyof typeof ROLE_MAP>).find((k) => ROLE_MAP[k] === role) ||
    "author";

  const FallbackIcon = role === "author" ? User : role === "translator" ? Languages : Building2;
  const subtitleText = role === "publisher" ? `${booksCount || 0} کتاب` : bio;

  const imageContainerClass =
    role === "publisher"
      ? "w-full h-28 sm:h-32 rounded-xl"
      : "mx-auto w-24 h-24 sm:w-28 sm:h-28 rounded-full";

  const imageModeClass = role === "publisher" ? "object-contain p-4" : "object-cover";

  return (
    <Link
      href={`/${urlRole}/${slug}`}
      className="group block text-center space-y-3 bg-card border border-border/40 hover:border-border/80 p-4 rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1"
    >
      <div
        className={`${imageContainerClass} border border-border/30 bg-muted/30 shadow-inner overflow-hidden flex items-center justify-center relative group-hover:brightness-95 transition-all`}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={fullName}
            fill
            sizes="(max-width: 640px) 100vw, 25vw"
            className={`${imageModeClass} w-full h-full group-hover:scale-105 transition-transform duration-500`}
          />
        ) : (
          <div className="flex flex-col items-center text-muted-foreground/30">
            <FallbackIcon className="h-10 w-10 stroke-[1.2]" />
          </div>
        )}
      </div>

      <div className="space-y-1 px-1">
        <h4 className="text-xs sm:text-sm font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors duration-200">
          {fullName}
        </h4>
        {subtitleText && (
          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed text-center opacity-85 group-hover:opacity-100 transition-opacity">
            {subtitleText}
          </p>
        )}
      </div>
    </Link>
  );
}


