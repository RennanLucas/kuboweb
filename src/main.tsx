import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import Studio, {studioPath} from "./materia/Studio";
import {TrackingListener} from "./TrackingListener";
import "./index.css";

const root = createRoot(document.getElementById("root")!);
if (studioPath(location.pathname)) {
  root.render(<HelmetProvider><TrackingListener/><Studio path={location.pathname}/></HelmetProvider>);
} else {
  import("./legacy").then(({default: App}) => root.render(<App/>));
}
