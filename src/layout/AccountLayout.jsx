import { Outlet } from "react-router-dom";
import { AccountMenuItems } from "../constants";
import  Menu  from "../components/Menu";

export default function AccountLayout() {
  return (
    <div className="flex gap-6 p-10 mt-20">
      <div className="flex-1">
        <Outlet />
      </div>
      <Menu items={AccountMenuItems} />
    </div>
  );
}