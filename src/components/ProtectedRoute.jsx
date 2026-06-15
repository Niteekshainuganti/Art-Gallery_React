import { Navigate } from "react-router-dom";

function ProtectedRoute({children}){

const login=true;

return login?

children

:

<Navigate to="/"/>;

}

export default ProtectedRoute;