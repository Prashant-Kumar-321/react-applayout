import { Outlet } from "react-router-dom";
import { Header } from "../components/Header/Header";
import { Sidebar } from "../components/Sidebar/Sidebar";

export const AppLayout = () => {
    return (
        <div className="flex flex-col h-screen">
            <div className="z-30">
                <Header />
            </div>

            <div className="flex-1 flex">
                <Sidebar />
                <Outlet />  
            </div>
        </div>
    )
}
