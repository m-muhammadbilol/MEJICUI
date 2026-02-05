import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import { motion } from "motion/react";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
createRoot(document.getElementById("root")).render(
  <>
    <App />
    <SmoothCursor />
  </>,
);
