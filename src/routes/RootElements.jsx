import { Navigate, Outlet, useLocation } from "react-router-dom";
import SideBar from "../layouts/layouts.sidebar";
import { useUser } from "../hooks/useUser";

export const RootElement = () => {
  const location = useLocation();

  const { user } = useUser();

  return user?.accessToken ? (
    <div className="flex min-h-screen">
      <SideBar />
      <div className="min-w-0 flex-1 px-5 md:px-10">
        <Outlet />
      </div>
    </div>
  ) : (
    <Navigate to={"/login"} state={{ from: location }} replace />
  );
};
