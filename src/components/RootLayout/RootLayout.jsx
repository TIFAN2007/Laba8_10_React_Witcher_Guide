import { Outlet } from "react-router";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
import Main from "../ui/Main.jsx";

export default function RootLayout() {
  return (
    <div className="app-shell">
      <Header />
      <Main><Outlet /></Main>
      <Footer />
    </div>
  );
}
