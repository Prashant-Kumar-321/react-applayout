import { Outlet } from "react-router-dom";
import { Header } from "../components/Header/Header";
import { Sidebar } from "../components/Sidebar/Sidebar";

export const AppLayout = () => {
    return (
        <div>
            <Header />
            <Outlet />
            <Sidebar />
        </div>
    )
}
