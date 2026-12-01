/**
 * A fixed wash of colour that drifts gently behind the page.
 * Keeps the whole journey feeling continuous instead of sectioned.
 *
 * Each wash is a radial gradient rather than a blurred circle: gradients are
 * cheap to raster and composite, while large `filter: blur()` layers force the
 * compositor to re-blend full-viewport textures on every scroll frame.
 * Only the top wash uses a slow compositor-only float; the rest stay static.
 */
export const Aurora = () => (
  <div
    className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    aria-hidden="true"
  >
    <div
      className="animate-float absolute -right-40 -top-48 h-[44rem] w-[44rem] rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(196, 139, 146, 0.3), transparent 70%)",
      }}
    />
    <div
      className="absolute -left-52 top-[32%] h-[36rem] w-[36rem] rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(214, 181, 159, 0.5), transparent 70%)",
      }}
    />
    <div
      className="absolute -bottom-40 right-[8%] h-[34rem] w-[34rem] rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(122, 158, 143, 0.26), transparent 70%)",
      }}
    />
  </div>
);
