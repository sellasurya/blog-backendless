import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Register2 from "./pages/Register2";
import Login from "./pages/Login";
import Dasboard from "./pages/Dasboard";
import { autLoader } from "./loaders/authLoaders";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BlogDetail from "./pages/BlogDetail";
import RootLayoud from "./layout/RootLayout";

const router = createBrowserRouter([
  {
    element: <RootLayoud />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/register2",
        element: <Register2 />,
      },
      {
        path: "/register2",
        element: <Register2 />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/dashboard",
        element: <Dasboard />,
        loader: autLoader,
      },
      {
        path: "/blogs/:objectId",
        element: <BlogDetail />,
      },
    ],
  },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />,
    </QueryClientProvider>
  </StrictMode>,
);
