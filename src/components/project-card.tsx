/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

function getInitials(value: string) {
  return value
    .split(/\s+/)
    .filter((word) => /^[A-Za-zÀ-ÿ0-9]/.test(word))
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

function ProjectPlaceholder({ title }: { title: string }) {
  return (
    <div className="w-full h-48 bg-linear-to-br from-muted via-background to-muted flex items-center justify-center border-b border-border">
      <div className="size-14 rounded-2xl border border-border bg-background/80 shadow-sm flex items-center justify-center text-base font-semibold tracking-tight text-muted-foreground">
        {getInitials(title)}
      </div>
    </div>
  );
}

function ProjectImage({
  src,
  alt,
  onOpen,
}: {
  src: string;
  alt: string;
  onOpen: () => void;
}) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <ProjectPlaceholder title={alt} />;
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Zoom ${alt}`}
      className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-48 object-cover transition-transform duration-200 hover:scale-[1.03]"
        onError={() => setImageError(true)}
      />
    </button>
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
}: Props) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const hasHref = Boolean(href) && href !== "#";
  const media = video ? (
    <video
      src={video}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-48 object-cover"
    />
  ) : image ? (
    <ProjectImage
      src={image}
      alt={title}
      onOpen={() => setLightboxOpen(true)}
    />
  ) : (
    <ProjectPlaceholder title={title} />
  );

  return (
    <>
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden transition-all duration-200",
        hasHref && "hover:ring-2 cursor-pointer hover:ring-muted",
        className
      )}
    >
      <div className="relative shrink-0">
        {hasHref && !image ? (
          <Link
            href={href!}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            {media}
          </Link>
        ) : (
          media
        )}
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          {hasHref && (
            <Link
              href={href!}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              aria-label={`Open ${title}`}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert prose-strong:text-foreground">
          <Markdown>{description}</Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
    {image && (
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={[{ src: image, alt: title }]}
      />
    )}
    </>
  );
}
