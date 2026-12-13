import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface ZoomableImageProps {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
}

/**
 * Blog image shown at its natural size (never stretched beyond it, so small
 * screenshots stay sharp). Click to open it full size in a dialog.
 */
const ZoomableImage = ({ src, alt, width, height }: ZoomableImageProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="blog-image-button group block mx-auto my-8 cursor-zoom-in rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label={alt ? `Enlarge image: ${alt}` : "Enlarge image"}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="blog-image block h-auto max-w-full rounded-xl border border-border shadow-md"
        />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[95vw] w-auto p-2 sm:p-4 bg-background">
          <DialogTitle className="sr-only">{alt || "Image"}</DialogTitle>
          <img
            src={src}
            alt={alt}
            className="block max-h-[85vh] max-w-full w-auto h-auto mx-auto rounded-lg"
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ZoomableImage;
