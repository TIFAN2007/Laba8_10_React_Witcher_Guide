import { Outlet } from "react-router";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
import Main from "../ui/Main.jsx";

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Header />
      <Main><Outlet /></Main>
      <Footer />
    </div>
  );
}
