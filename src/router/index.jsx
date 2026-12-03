import { createBrowserRouter } from "react-router";
import RootLayout from "../components/RootLayout/RootLayout.jsx";
import Home from "../pages/Home/Home.jsx";
import Books from "../pages/Books/Books.jsx";
import ReadingOrder from "../pages/ReadingOrder/ReadingOrder.jsx";
import About from "../pages/About/About.jsx";
import Contacts from "../pages/Contacts/Contacts.jsx";
import NotFound from "../pages/NotFound/NotFound.jsx";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "books", element: <Books /> },
      { path: "reading-order", element: <ReadingOrder /> },
      { path: "about", element: <About /> },
      { path: "contacts", element: <Contacts /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
