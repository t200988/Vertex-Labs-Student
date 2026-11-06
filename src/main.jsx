import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./Context/ThemeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <Toaster
          position="top-center"
          richColors={false}
          duration={2000}
          closeButton={false}
          toastOptions={{
            className: "vertex-toast",
            style: {
              width: "360px",
              maxWidth: "calc(100vw - 32px)",
              fontFamily: "Estedad",
              direction: "rtl",
            },
          }}
        />

        <App />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
);
