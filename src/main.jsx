import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./pages/root";
import Navbar from "./components/nav";
import Destination from "./pages/destination";
import Activities from "./pages/activities";
import PostDetails from "./pages/postDetails";
import Footer from "./components/footer";
import Contact from "./pages/contact";
import Dashboard from "./pages/dashboard";

// import ErrorPage from "./error-page";

const router = createBrowserRouter([
  { path: "/", element: <Root /> },
  { path: "/destination", element: <Destination /> },
  { path: "/activities", element: <Activities /> },
  { path: "/contact", element: <Contact /> },
  { path: "/post/:id", element: <PostDetails /> },
  { path: "/dashboard", element: <Dashboard /> },
]);

function App() {
  return (
    <React.StrictMode>
      <Navbar />
      <RouterProvider router={router} />
      <Footer />
    </React.StrictMode>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
