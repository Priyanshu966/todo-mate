import { Navigate } from "react-router";
import { useSelector } from "react-redux";

const PublicRoute = ({ children }) => {
  const { user } = useSelector((store) => store.user);
  if (user) {
    return <Navigate to="/" />;
  }
  return children;
};

export default PublicRoute;
