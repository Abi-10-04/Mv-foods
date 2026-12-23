import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Loading from "./admin/Loading";

const PrivateRoute = ({ children, allowedRoles = [] }) => {
  // Get the user object and fetchMe loading state
  const { user } = useSelector((state) => state.users.auth);
  const loading = useSelector((state) => state.users.loading.fetchMe);

  if (loading) {
    return <Loading />;
  }

  // Redirect if user is not logged in
  if (!user) return <Navigate to="/login" replace />;

  // Redirect if role is not allowed
  if (allowedRoles.length && !allowedRoles.includes(user.role))
    return <Navigate to="/login" replace />;

  return children;
};

export default PrivateRoute;
