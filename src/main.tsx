import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";

// ✅ Make sure TypeScript knows the element exists
const rootElement = document.getElementById("root");

if (!rootElement) {
    throw new Error("❌ Root element not found in index.html");
}

const root = createRoot(rootElement);

root.render(
    // <StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    // {/*</StrictMode>*/}
);
