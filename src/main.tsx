import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import Studio, {studioPath} from "./materia/Studio";
import {TrackingListener} from "./TrackingListener";
import {conceptRoute} from "./materia/world/concept-routes";
import {collection,collectionPath} from "./materia/world/case-catalogue";
import "./index.css";

// Let Helmet reconcile the build-time tags, including on SPA fallback URLs.
document.head.querySelectorAll(
  'link[rel="canonical"],meta[name="description"],meta[name="robots"],meta[property^="og:"],meta[name^="twitter:"]'
).forEach(tag => tag.setAttribute("data-rh","true"));

const root = createRoot(document.getElementById("root")!);
const direct=conceptRoute(location.pathname);
const legacyIndex=new URLSearchParams(location.search).has("demo")
  ? collection.findIndex(item=>collectionPath(item.slug)===location.pathname.replace(/\/$/,""))
  : -1;
if(direct||legacyIndex>=0){
  import("./materia/world/ConceptSites").then(({ConceptSite})=>
    root.render(<HelmetProvider><ConceptSite index={direct?.index??legacyIndex} page={direct?.page}/></HelmetProvider>));
} else if (studioPath(location.pathname)) {
  root.render(<HelmetProvider><TrackingListener/><Studio path={location.pathname}/></HelmetProvider>);
} else {
  import("./legacy").then(({default: App}) => root.render(<App/>));
}
