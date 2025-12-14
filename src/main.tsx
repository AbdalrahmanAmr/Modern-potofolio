import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { queryClient } from "./lib/queryClient";
import RootLayout from "./routes/RootLayout";
import SinglePage from "./pages/SinglePage";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RootLayout>
        <SinglePage />
      </RootLayout>
      {/* Vercel Analytics - tracks page views and custom events */}
      <Analytics />
      {/* Vercel Speed Insights - monitors Core Web Vitals */}
      <SpeedInsights />
    </QueryClientProvider>
  </StrictMode>
);
