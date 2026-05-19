import { Outlet } from "react-router-dom";
import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      <Header />
      <Nav />

      <main className="container my-4">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default Layout;