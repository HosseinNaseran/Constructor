import { Outlet } from "react-router-dom";
import { AccountMenuItems } from "../constants";
import Menu from "../components/Menu";

export default function AccountLayout() {
  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 p-4 md:p-10 mt-20">
      
      <div className="flex-1 min-w-0 order-2 lg:order-1">
        <Outlet />
      </div>
      
      
      <div className="shrink-0 w-full lg:w-auto order-1 lg:order-2 self-start">
        <Menu items={AccountMenuItems} />
      </div>
    </div>
  );
}