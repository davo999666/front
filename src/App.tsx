import Map from "./main_components/Map.tsx";
import Header from "./main_components/Header.tsx";
import {BrowserRouter} from "react-router-dom";
import MainRouters from "./main_components/Main.Routers.tsx";


function App() {

    return (
        <BrowserRouter>
            <div className="flex flex-col h-screen w-full bg-gray-100">
                <Header/>
                <Map/>
                <MainRouters />
            </div>
        </BrowserRouter>
    )
}

export default App
