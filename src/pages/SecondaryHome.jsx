import RestHeader from "../components/RestHeader";
import { Outlet } from "react-router";

export default function SecondaryHome() {
  return (
    <div>
      <RestHeader />
      <Outlet />
    </div>
  );
}
