import { jwtDecode } from "jwt-decode";

function isTokenExpired(token) {
    if(!token) return true;
    const { exp } = jwtDecode(token);
    return Date.now() >= exp * 1000;
};

export const tokenUtils = {
    isTokenExpired,
}