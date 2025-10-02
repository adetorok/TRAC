import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import About from "./pages/About";
import SponsorLanding from "./pages/SponsorLanding";
import SponsorProposal from "./pages/SponsorProposal";
import SiteLanding from "./pages/SiteLanding";
import SiteProposal from "./pages/SiteProposal";
import Protected from "./components/Protected";
import Verify from "./pages/Verify";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "sponsor", element: <SponsorLanding /> },
      { path: "site", element: <SiteLanding /> },
      { path: "auth/verify", element: <Verify /> },
      { path: "sponsor/proposal", element: <Protected><SponsorProposal /></Protected> },
      { path: "site/proposal", element: <Protected><SiteProposal /></Protected> }
    ]
  }
]);
