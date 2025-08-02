import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./redux/store"; // Import Redux store
import App from "./App"; // Import main App component
import "./styles/global.css"; // Import global styles

// Find the root element
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the app wrapped in the Redux Provider to make the store available throughout the app
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
