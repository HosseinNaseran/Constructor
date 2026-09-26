import { Outlet } from "react-router-dom";
import { AccountMenuItems } from "../constants";
import  Menu  from "../components/Menu";

export default function AccountLayout() {
  return (
    <div className="w-full flex gap-6 p-10 mt-20">
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
      <div className="shrink-0 top-4 self-start">

      <Menu items={AccountMenuItems} />
      </div>
    </div>
  );
}