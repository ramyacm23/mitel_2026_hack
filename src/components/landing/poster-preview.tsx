import Image from "next/image";

export function PosterPreview() {
  return (
    <div className="poster-image-stage">
      <div className="poster-image-frame">
        <div className="poster-image-topline"><span><i /> EVENT POSTER</span><span>HEALTH TECH-A-THON · 2026</span></div>
        <Image src="/mitel_theme.jpeg" width={1024} height={1536} alt="Health Tech-A-Thon 2026 event poster" className="poster-image" sizes="(max-width: 640px) 90vw, (max-width: 1100px) 44vw, 520px" />
        <div className="poster-image-caption"><span>VIT CHENNAI</span><i /><span>14–15 DECEMBER 2026</span></div>
      </div>
      <span className="poster-image-aside" aria-hidden="true">OFFICIAL EVENT ARTWORK <i /> CONNECTING DEVICES</span>
    </div>
  );
}
