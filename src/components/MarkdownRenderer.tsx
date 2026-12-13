import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import CodeBlock from "./CodeBlock";
import ZoomableImage from "./ZoomableImage";

interface MarkdownRendererProps {
  content: string;
}

const getSafeEmbedUrl = (src?: string) => {
  if (!src) return null;

  try {
    const url = new URL(src);
    const youtubeHosts = [
      "www.youtube.com",
      "youtube.com",
      "www.youtube-nocookie.com",
      "youtube-nocookie.com",
      "youtu.be",
    ];

    if (youtubeHosts.includes(url.hostname)) {
      const videoId = url.hostname === "youtu.be"
        ? url.pathname.slice(1)
        : url.pathname.startsWith("/embed/")
          ? url.pathname.split("/embed/")[1]
          : url.searchParams.get("v");

      if (videoId) {
        return `https://www.youtube-nocookie.com/embed/${videoId}`;
      }
    }

    if (url.hostname === "app.powerbi.com" && url.pathname === "/view" && url.searchParams.has("r")) {
      return url.toString();
    }
  } catch {
    return null;
  }

  return null;
};

// Medium exports every image with the placeholder alt "captionless image".
// Treat that as "no description" instead of announcing it to screen readers and search engines.
const cleanAlt = (alt?: string) => {
  const value = (alt || "").trim();
  return /^(captionless image|image)$/i.test(value) ? "" : value;
};

const MarkdownRenderer = ({ content }: MarkdownRendererProps) => {
  return (
    <div className="prose-blog">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          iframe: ({ src, title, ...props }) => {
            const safeSrc = getSafeEmbedUrl(src);

            if (!safeSrc) {
              return <p>Unsupported embed URL. Use a YouTube video URL or a public Power BI `/view?r=...` URL.</p>;
            }

            return (
              <span className="block my-8 rounded-xl overflow-hidden shadow-md aspect-video w-full">
                <iframe
                  src={safeSrc}
                  title={title || "Embedded content"}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  {...props}
                />
              </span>
            );
          },
          h1: ({ children }) => {
            const id = String(children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            return <h1 id={id}>{children}</h1>;
          },
          h2: ({ children }) => {
            const id = String(children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            return <h2 id={id}>{children}</h2>;
          },
          h3: ({ children }) => {
            const id = String(children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            return <h3 id={id}>{children}</h3>;
          },
          h4: ({ children }) => {
            const id = String(children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            return <h4 id={id}>{children}</h4>;
          },
          img: ({ src, alt, width, height }) => {
            // External images (e.g. Medium CDN) are used as-is; local paths get the site base prepended.
            let finalSrc = src || "";
            if (!finalSrc.startsWith("http")) {
              const base = import.meta.env.BASE_URL.replace(/\/$/, "");
              let path = finalSrc;
              if (base !== "" && path.startsWith(base)) path = path.replace(base, "");
              if (!path.startsWith("/")) path = "/" + path;
              finalSrc = `${base}${path}`;
            }

            return (
              <ZoomableImage
                src={finalSrc}
                alt={cleanAlt(alt)}
                width={width}
                height={height}
              />
            );
          },
            code: ({ className, children, ...props }) => {
            // \S+ (not \w+) so names like "C#" survive. A fenced block with no language
            // has no class, so treat anything multi-line as a block too.
            const match = /language-(\S+)/.exec(className || "");
            const isInline = !match && !className && !String(children).includes("\n");
            
            if (isInline) {
              return <code {...props}>{children}</code>;
            }
            
            return (
              <CodeBlock language={match?.[1] || "text"}>
                {String(children).replace(/\n$/, "")}
              </CodeBlock>
            );
          },
          pre: ({ children }) => {
            return <pre className="not-prose">{children}</pre>;
          },
          a: ({ href, children }) => {
            const isExternal = href?.startsWith("http");
            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
