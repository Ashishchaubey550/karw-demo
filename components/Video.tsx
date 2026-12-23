"use client";

import Image from "next/image";
import { useState } from "react";

/** YouTube loads only after a click, so the page stays fast and sets no cookies up front. */
export default function Video({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="video">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)}>
          <Image src={poster} alt="" fill loading="eager" quality={78} sizes="100vw" />
          <span className="btn btn-light">Play the walkthrough</span>
        </button>
      )}
    </div>
  );
}
