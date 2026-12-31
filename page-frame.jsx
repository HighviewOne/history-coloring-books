// Every picture sits in the same rounded frame. Ground, sea and sky shapes are
// drawn as plain rectangles, so without this their square corners stick out
// past it. Clip each page's art to the frame and draw the outline on top.
// Loaded after all the page files, once PAGES_DATA is complete.
const FRAME_CLIP = { x: 20 - STROKE_W / 2, y: 20 - STROKE_W / 2, width: 560 + STROKE_W, height: 560 + STROKE_W, rx: 28 + STROKE_W / 2 };

function framed(Art) {
  return function FramedArt(props) {
    const clipId = 'frame-' + React.useId().replace(/[^\w-]/g, '');
    const svg = Art(props);
    return React.cloneElement(svg, null,
      <defs><clipPath id={clipId}><rect {...FRAME_CLIP} /></clipPath></defs>,
      <g clipPath={`url(#${clipId})`}>{svg.props.children}</g>,
      <rect x="20" y="20" width="560" height="560" rx="28" fill="none" style={{ pointerEvents: 'none' }} />,
    );
  };
}

PAGES_DATA.forEach((p) => { p.Component = framed(p.Component); });
