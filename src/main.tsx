import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import Studio, {studioPath} from "./materia/Studio";
import {TrackingListener} from "./TrackingListener";
import "./index.css";

// Let Helmet reconcile the build-time tags, including on SPA fallback URLs.
document.head.querySelectorAll(
  'link[rel="canonical"],meta[name="description"],meta[name="robots"],meta[property^="og:"],meta[name^="twitter:"]'
).forEach(tag => tag.setAttribute("data-rh","true"));

const root = createRoot(document.getElementById("root")!);
if (studioPath(location.pathname)) {
  root.render(<HelmetProvider><TrackingListener/><Studio path={location.pathname}/></HelmetProvider>);
} else {
  import("./legacy").then(({default: App}) => root.render(<App/>));
}
