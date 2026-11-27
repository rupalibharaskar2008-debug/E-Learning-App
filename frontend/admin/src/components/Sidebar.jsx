
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: "🏠",
    },
    {
      name: "Manage Courses",
      path: "/courses",
      icon: "📚",
    },
    {
      name: "Add Course",
      path: "/add-course",
      icon: "➕",
    },
    {
      name: "Users",
      path: "/users",
      icon: "👥",
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-[#160025] via-[#22003d] to-[#0b0015] border-r border-purple-500/20 px-5 py-7 text-white shadow-2xl shadow-purple-950/40">

      {/* Logo */}
      <div className="mb-10">
        <div className="flex items-center gap-3">

          {/* Logo Circle */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/40 border border-purple-300/30">
            🎓
          </div>

          {/* Logo Text */}
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              LearnHub
            </h1>

            <p className="text-xs text-purple-300 mt-1">
              Admin Panel
            </p>
          </div>

        </div>
      </div>

      {/* Menu Title */}
      <p className="text-xs uppercase tracking-[0.18em] text-purple-400 font-semibold mb-4">
        Admin Menu
      </p>

      {/* Navigation */}
      <nav className="space-y-2">

        {menuItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`group flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                active
                  ? "bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white shadow-lg shadow-purple-500/30"
                  : "text-gray-300 hover:bg-purple-500/15 hover:text-white hover:translate-x-1 border border-transparent hover:border-purple-500/20"
              }`}
            >

              {/* Icon */}
              <span
                className={`text-lg transition-transform duration-300 ${
                  !active ? "group-hover:scale-110" : ""
                }`}
              >
                {item.icon}
              </span>

              {/* Menu Name */}
              <span className="font-medium">
                {item.name}
              </span>

            </Link>
          );
        })}

      </nav>

      {/* Bottom Card */}
      <div className="mt-10 pt-6 border-t border-purple-500/20">

        <div className="bg-gradient-to-br from-purple-500/15 to-pink-500/10 border border-purple-400/20 rounded-2xl p-4 shadow-lg shadow-purple-950/20">

          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">✨</span>

            <p className="text-sm font-semibold text-white">
              LearnHub
            </p>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Manage your learning platform
          </p>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;