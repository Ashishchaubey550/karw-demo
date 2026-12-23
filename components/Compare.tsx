"use client";

import Image from "next/image";
import { useState } from "react";

/** Drag from drawing to finished room. A native range input keeps it touch and keyboard friendly. */
export default function Compare() {
  const [v, setV] = useState(46);
  return (
    <figure className="compare" style={{ "--v": `${v}%` } as React.CSSProperties}>
      <div className="compare-stage">
        <Image src="/img/nvt-lounge.webp" alt="The finished lounge at NVT Symphony of Orchards" fill quality={78} sizes="(max-width: 1100px) 94vw, 1240px" />
        <div className="compare-top">
          <Image src="/img/lounge-drawing.webp" alt="The same lounge shown as a line drawing" fill quality={78} sizes="(max-width: 1100px) 94vw, 1240px" />
        </div>
        <span className="compare-line" aria-hidden="true" />
        <input
          id="compare-range"
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => setV(+e.target.value)}
          aria-label="Slide between the drawing and the finished room"
        />
      </div>
      <figcaption>
        <span>Drag to go from drawing to finished room</span>
        <span>Lounge, NVT Symphony of Orchards. Drawing illustrated from the photograph.</span>
      </figcaption>
    </figure>
  );
}
