import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AppRoutes from "./configs/AppRoutes.jsx";
import {ChatProvider} from "./context/ChatContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
 
  <BrowserRouter>
  <Toaster />
  <ChatProvider>
    <AppRoutes />
    </ChatProvider>
  </BrowserRouter>
 
);
