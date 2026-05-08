import { Link } from "react-router-dom";

export const Sidebar = () =>  {
    return (
        <aside className="w-64 h-full bg-pink-100 p-4 shadow-md shadow-pink-300">
            <div className="flex flex-col h-full justify-between">
                {/* Sidebar Content */}

                <ul className="space-y-4">
                    <li className="cursor-pointer hover:bg-pink-200 p-2 rounded">
                        <Link to="/">Home</Link>
                    </li>
                    <li className="cursor-pointer hover:bg-pink-200 p-2 rounded">
                        <Link to="/new-heart-patch-note">Heart Patch Note</Link>
                    </li>
                    <li className="cursor-pointer hover:bg-pink-200 p-2 rounded">
                        <Link to="/notification">Notification</Link>
                    </li>
                </ul>

                {/* Profile Section */}
                <div className="mt-8">
                    <h2 className="text-lg font-bold text-pink-600">Profile</h2>
                    <p className="text-gray-600">User Information</p>
                </div>
            </div>
        </aside>
    )
}