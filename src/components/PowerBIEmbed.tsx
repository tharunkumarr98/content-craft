import { ExternalLink } from "lucide-react";

interface PowerBIEmbedProps {
  src: string;
  title: string;
  /** Report page shape, "16:9" by default. Also accepts "4:3" or a size such as "1280x720". */
  aspectRatio?: string;
}

// Height of the grey bar Power BI adds under a publish-to-web report (zoom, page navigation, share).
const POWER_BI_FOOTER_PX = 56;

const parseRatio = (value?: string): number => {
  const m = value?.match(/^\s*(\d+(?:\.\d+)?)\s*[:x/]\s*(\d+(?:\.\d+)?)\s*$/i);
  if (!m) return 9 / 16;
  const w = parseFloat(m[1]);
  const h = parseFloat(m[2]);
  return w > 0 && h > 0 ? h / w : 9 / 16;
};

/**
 * Responsive publish-to-web embed. The frame keeps the report page's shape at every width
 * (plus room for Power BI's footer bar), so a report set to "Fit to page" fills it with no
 * scrollbars or letterboxing.
 */
const PowerBIEmbed = ({ src, title, aspectRatio }: PowerBIEmbedProps) => {
  const ratio = parseRatio(aspectRatio);
  return (
    <div>
      <div
        className="relative w-full overflow-hidden rounded-xl border border-border bg-card shadow-lg"
        style={{ paddingTop: `calc(${(ratio * 100).toFixed(4)}% + ${POWER_BI_FOOTER_PX}px)` }}
      >
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          frameBorder="0"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <div className="mt-3 flex justify-end">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          Open full screen <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};

export default PowerBIEmbed;
