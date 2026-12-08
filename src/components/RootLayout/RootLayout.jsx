import { Outlet } from "react-router";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
import Main from "../Main/Main.jsx";
import "./RootLayout.scss";

export default function RootLayout() {
  return (
    <div className="root-layout app-shell min-h-screen flex flex-col">
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </div>
  );
}
