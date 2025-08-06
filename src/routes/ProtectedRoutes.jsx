import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoutes({ children }) {
    const token = localStorage.getItem("JWT-token");
    const location = useLocation();

    if(!token) {
        return <Navigate to="/signin" replace state={{from: location}}/>
    }
    return children;
}


export default ProtectedRoutes;