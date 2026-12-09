
import { Menu, Bell, Search, UserCircle } from "lucide-react";

const AdminNavbar = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-gray-800">
            Admin Dashboard
          </h2>
          <p className="hidden text-xs text-gray-500 sm:block">
            Manage your online store
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button className="hidden rounded-full bg-gray-100 p-2.5 text-gray-600 sm:block">
          <Search size={19} />
        </button>

        <button className="relative rounded-full bg-gray-100 p-2.5 text-gray-600">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500" />
        </button>

        <div className="flex items-center gap-2 border-l border-gray-200 pl-3 sm:pl-5">
          <UserCircle size={34} className="text-gray-500" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">Administrator</p>
            <p className="text-xs text-gray-500">Store Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
