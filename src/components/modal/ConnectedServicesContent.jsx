import { TbUnlink } from "react-icons/tb";

export default function ConnectedServicesContent() {
  return (
    <div className="flex flex-col items-center gap-5 text-gray-500">
      <TbUnlink size={50} />
      <p>There is no connected service.</p>
    </div>
  );
}