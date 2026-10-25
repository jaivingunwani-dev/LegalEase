import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import App from "./App.jsx";
import { LawyerProvider } from "./context/LawyerContext.jsx";
import { store } from "./redux/store.js";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
<React.StrictMode> <Provider store={store}> <BrowserRouter> <LawyerProvider> <App /> </LawyerProvider> </BrowserRouter> </Provider>
</React.StrictMode>
);
