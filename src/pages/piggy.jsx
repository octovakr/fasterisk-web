// Build-time thumbnails: WebP, 190px width (see scripts/generate-piggy-thumbs.js)
const PIGGY_IMAGES = Array.from({ length: 72 }, (_, i) => `/piggy-shots/thumbs/piggy${String(i + 1).padStart(3, '0')}.webp`)

export default function Piggy() {
  return (
    <div className="pt-[50px] px-1.5 pb-2.5 flex flex-wrap justify-center items-center text-center">
      {PIGGY_IMAGES.map((src, i) => (
        <img key={i} src={src} alt={`Piggy ${i + 1}`} className="max-w-[95px] m-1.5" loading="lazy" />
      ))}
    </div>
  )
}
