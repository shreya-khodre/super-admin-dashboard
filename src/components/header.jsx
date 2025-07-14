
import {
  Search,
  Bell,
  MessageSquare,
  Heart,
  Settings,
  ChevronDown
} from "lucide-react";

const Header = () => {
  return (
    <div className="bg-slate-800 p-2 flex items-center justify-between border-b border-slate-700">
      {/* Search Bar */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search"
            className="bg-slate-700 text-white pl-10 pr-4 py-2 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-slate-600"
          />
        </div>
      </div>

      {/* Right Side - Notifications & Profile */}
      <div className="flex items-center space-x-4">
        {/* Notification Icons */}
        <div className="flex items-center space-x-3 gap-2">
          <div className="relative">
            <Bell className="w-6 h-6 text-gray-300 hover:text-white cursor-pointer" />
            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              4
            </span>
          </div>

          <div className="relative">
            <MessageSquare className="w-6 h-6 text-gray-300 hover:text-white cursor-pointer" />
            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              10
            </span>
          </div>

          <div className="relative">
            <Heart className="w-6 h-6 text-gray-300 hover:text-white cursor-pointer" />
            <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              0
            </span>
          </div>

          <div className="relative">
            <Settings className="w-6 h-6 text-gray-300 hover:text-white cursor-pointer" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              1
            </span>
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center space-x-3 cursor-pointer hover:bg-slate-700 p-2 rounded-lg transition-colors">
          <div className="text-right">
            <div className="text-sm text-gray-300">Hello, Jhansukh</div>
          </div>
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">J</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
};

export default Header;

