import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Статическая версия: без tRPC, авторизации и серверного API.
createRoot(document.getElementById("root")!).render(<App />);