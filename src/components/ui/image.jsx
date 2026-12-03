import * as React from "react";

/**
 * Standalone image component serving local static assets cleanly.
 * Accepts legacy `fittingType` prop for drop-in compatibility with existing views.
 */
const Image = React.forwardRef(({ src, alt = "", fittingType, originWidth, originHeight, focalPointX, focalPointY, quality, ...props }, ref) => {
  const objectFitClass = fittingType === "fit" ? "object-contain" : "object-cover";
  const mergedClassName = props.className ? props.className : objectFitClass;

  return <img ref={ref} src={src} alt={alt} {...props} className={mergedClassName} />;
});

Image.displayName = "Image";

export { Image };
