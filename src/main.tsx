import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from 'react-hot-toast';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import RootLayoud from "./layout/RootLayout";
import { autLoader } from "./loaders/authLoaders";
import BlogDetail from "./pages/BlogDetail";
import CreateBlog from "./pages/CreateBlog";
import Dasboard from "./pages/Dasboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Register2 from "./pages/Register2";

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
      {
        path: "/write",
        element: <CreateBlog />,
        loader: autLoader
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

    <Toaster />
  </StrictMode>,
);
