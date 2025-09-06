import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoutes({ children }) {
    const location = useLocation();
    let token = useSelector( (state) => state.auth.token);

    if(!token) {
        return <Navigate to="/signin" replace state={{from: location}}/>
    }

    return children;
}


export default ProtectedRoutes;