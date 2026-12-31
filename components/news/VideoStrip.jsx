"use client";

import { useState } from "react";
import Image from "next/image";
import { FaPlay } from "react-icons/fa";

/**
 * YouTube videos shown as thumbnails; the player is only loaded when a reader
 * presses play, so the page stays fast.
 */
function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);
  const title = video.title || "वीडियो";

  return (
    <li className="w-72 shrink-0 snap-start sm:w-auto">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`वीडियो चलाएं: ${title}`}
            className="group absolute inset-0"
          >
            <Image
              src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(max-width: 640px) 288px, 300px"
              className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition-transform group-hover:scale-110">
              <FaPlay aria-hidden="true" className="ml-0.5" />
            </span>
          </button>
        )}
      </div>
      <h3 className="mt-2 text-[0.9375rem] font-bold leading-snug text-white line-clamp-2">{title}</h3>
    </li>
  );
}

export default function VideoStrip({ videos = [] }) {
  if (!videos.length) return null;
  return (
    <ul className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </ul>
  );
}
