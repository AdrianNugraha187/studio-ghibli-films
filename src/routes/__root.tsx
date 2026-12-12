import { Outlet, createRootRoute } from "@tanstack/react-router";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ErrorPage from "../pages/ErrorPage";
import PageNotFound from "../pages/PageNotFound";

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: ErrorPage,
  notFoundComponent: PageNotFound,
});

function RootComponent() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink transition-colors duration-150">
      <header>
        <Navbar />
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}
