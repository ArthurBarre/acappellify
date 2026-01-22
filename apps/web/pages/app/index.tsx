import { Button } from "ui/components/ui/button";
import LeftApp from "@/components/app-left";
import AppRight from "@/components/app-right";

export default function App() {

  return (
    <div className="w-full h-screen flex flex-row">
      <LeftApp />
      <div className="w-px bg-gray-300"></div>
      <AppRight />
    </div>
  );
}
