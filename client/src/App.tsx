import Home from "./pages/Home";
import Privacy from "./pages/Privacy";

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  return pathname === "/politica-de-privacidade" ? <Privacy /> : <Home />;
}
