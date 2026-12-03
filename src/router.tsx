import { createBrowserRouter } from "react-router"

import { RootLayout } from "./components/layout/RootLayout"
import { AboutPage } from "./pages/AboutPage"
import { FeaturesPage } from "./pages/FeaturesPage"
import { FollowUsPage } from "./pages/FollowUsPage"
import { HomePage } from "./pages/HomePage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { UnderConstructionPage } from "./pages/UnderConstructionPage"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFoundPage standalone />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "features", element: <FeaturesPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "follow-us", element: <FollowUsPage /> },
      { path: "welcome", element: <UnderConstructionPage /> },
      // Any URL that does not match a page above lands on the branded 404.
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])
