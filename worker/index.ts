/** Cloudflare Worker entry point for the WiT Web Co site. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { FORMSPREE_ORIGIN, getInquiryFormEndpoint } from "../app/lib/formspree";
import { SITE_URL } from "../app/lib/site";

interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

function withSecurityHeaders(request: Request, response: Response) {
  const headers = new Headers(response.headers);
  // Keep pilot policy pages accessible to reviewers but out of search results.
  // Do not disallow crawling in robots.txt: crawlers must read this directive.
  const { pathname, protocol } = new URL(request.url);
  if (/^\/sms-(terms|privacy)\/?$/.test(pathname)) {
    headers.set("x-robots-tag", "noindex, nofollow, noarchive");
  }
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("x-content-type-options", "nosniff");
  headers.set("x-frame-options", "DENY");
  headers.set("cross-origin-opener-policy", "same-origin");
  headers.set(
    "permissions-policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  );
  const formspree = (pathname === "/contact" || pathname === "/contact/") && getInquiryFormEndpoint()
    ? ` ${FORMSPREE_ORIGIN}`
    : "";
  headers.set(
    "content-security-policy",
    `default-src 'self'; base-uri 'self'; form-action 'self'${formspree}; connect-src 'self'${formspree}; frame-ancestors 'none'; img-src 'self' data:; object-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'`,
  );

  if (protocol === "https:") {
    headers.set("strict-transport-security", "max-age=31536000; includeSubDomains");
  }

  if (headers.get("content-type")?.startsWith("text/html")) {
    headers.set("cache-control", "public, max-age=0, must-revalidate");
  }

  return new Response(response.body, {
    headers,
    status: response.status,
    statusText: response.statusText,
  });
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Preserve paths, queries, and request methods when moving public visitors
    // to the permanent HTTPS address. Local and preview hosts stay independent.
    const canonical = new URL(SITE_URL);
    if (
      url.hostname === "www.witwebco.com" ||
      url.hostname === "wit-web-co.ejwit004.workers.dev" ||
      (url.hostname === canonical.hostname && url.protocol !== "https:")
    ) {
      url.protocol = canonical.protocol;
      url.host = canonical.host;
      return withSecurityHeaders(request, Response.redirect(url.href, 308));
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      const response = await handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
      return withSecurityHeaders(request, response);
    }

    const response = await handler.fetch(request, env, ctx);
    return withSecurityHeaders(request, response);
  },
};

export default worker;
