import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import Chat from "./pages/Chat.tsx";
import UploadDocument from "./pages/UploadDocument.tsx";
import Bookmarks from "./pages/Bookmarks.tsx";
import Topics from "./pages/Topics.tsx";
import FAQ from "./pages/FAQ.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        index: true,
        element: <Home />,
      },
      {
        path: "/chat",
        element: <Chat />,
      },
      {
        path: "/upload",
        element: <UploadDocument />,
      },
      {
        path: "/bookmarks",
        element: <Bookmarks />,
      },
      {
        path: "/topics",
        element: <Topics />,
      },
      {
        path: "/faq",
        element: <FAQ />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;