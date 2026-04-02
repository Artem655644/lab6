import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";
import { PostsProvider } from "./store/postsStore";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <PostsProvider>
      <App />
    </PostsProvider>
  </React.StrictMode>
);