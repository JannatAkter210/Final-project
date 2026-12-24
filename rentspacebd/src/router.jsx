import {createBrowserRouter} from "react-router-dom";
import MainLayouts from "./layouts/MainLayouts";
import Home from "./pages/Home";
import NotFound from "./NotFound";
import Listing from './pages/Listing';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayouts></MainLayouts>,
        errorElement: <NotFound></NotFound>,
        
        children: [
            {
                index: true, element : <Home></Home>
            },

         {
    path: 'listing', 
    element: <Listing />
}

        ]
    }

])