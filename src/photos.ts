const dimensions: Record<string, [number, number]> = {
  "/salon/station.webp": [1000, 1500],
  "/salon/waves.webp": [832, 830],
  "/salon/pedicure-room.webp": [1080, 810],
  "/salon/flowers.webp": [1125, 1500],
  "/services/depilation.webp": [934, 934],
  "/services/massage.webp": [960, 960],
  "/services/pedicure.webp": [483, 483],
  "/services/permanent.webp": [988, 990],
};
export function thumbnail(src: string, sizes = "(max-width:680px) 85vw, 35vw") {
  const [width, height] = dimensions[src] ?? [1080, 1080];
  return {
    width,
    height,
    sizes,
    srcSet:
      import.meta.env.PROD && width > 500
        ? src.replace(".webp", "-small.webp") +
          " 480w, " +
          src +
          " " +
          width +
          "w"
        : undefined,
  };
}
