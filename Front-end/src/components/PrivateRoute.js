import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  
  if (!user || !user._id) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default PrivateRoute;