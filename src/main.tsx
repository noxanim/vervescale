import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import "./index.css";

const ThankYou = lazy(() => import("./ThankYou"));
const ArticleMetaAds = lazy(() => import("./pages/ArticleMetaAds"));

function Root() {
  const [path, setPath] = React.useState(window.location.pathname);

  React.useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const normalized = path.toLowerCase().replace(/\/+$/, "");
  if (normalized === "/thank-you" || normalized.startsWith("/thank-you/")) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#050E1A]" />}>
        <ThankYou />
      </Suspense>
    );
  }

  if (
    normalized === "/meta-ads-mistakes" ||
    normalized.startsWith("/meta-ads-mistakes/") ||
    normalized === "/blog/meta-business-manager-mistakes" ||
    normalized.startsWith("/blog/meta-business-manager-mistakes/") ||
    normalized === "/article-meta-ads" ||
    normalized.startsWith("/article-meta-ads/") ||
    normalized === "/blog" ||
    normalized.startsWith("/blog/")
  ) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#050E1A]" />}>
        <ArticleMetaAds />
      </Suspense>
    );
  }

  return <App />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Root />
    <Analytics />
  </React.StrictMode>
);
