import { Bell, Dot, Drama, Home, Users } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useAuthUser } from "../hooks/useAuthUser";
import { useEffect, useState } from "react";

const Sidebar = () => {
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isFriends = location.pathname.startsWith("/friends");
  const isNotifications = location.pathname.startsWith("/notifications");

  const {authUser} = useAuthUser();

   const [isVisible, setIsVisible] = useState(window.innerWidth >= 768);

   useEffect(() => {
     const handleResize = () => setIsVisible(window.innerWidth >= 768);
     window.addEventListener("resize", handleResize);
     return () => window.removeEventListener("resize", handleResize);
   }, []);

   if (!isVisible) return null;

  return (
    <aside className="min-h-full max-w-56 w-full p-4 flex flex-col items-center">
      <div className="flex items-center justify-center space-x-4 text-[#8b46b9] text-2xl mb-4">
        <Drama color="#8b46b9" size={36} />
        <span>MeetChat</span>
      </div>
      <div className="flex flex-col items-start gap-2 justify-center w-full mt-2">
        <Link to="/" className="w-full">
          <button
            className={`btn btn-ghost w-full rounded-full ${
              isHome && "btn-active"
            }  flex justify-start`}>
            <Home size={18} />
            Home
          </button>
        </Link>
        <Link to="/friends" className="w-full">
          <button
            className={`btn btn-ghost w-full rounded-full ${
              isFriends && "btn-active"
            }  flex justify-start`}>
            <Users size={18} />
            Friends
          </button>
        </Link>
        <Link to="/notifications" className="w-full">
          <button
            className={`btn btn-ghost w-full rounded-full ${
              isNotifications && "btn-active"
            }  flex justify-start`}>
            <Bell size={18} />
            Notifications
          </button>
        </Link>
      </div>

      <div className="flex items-center justify-start gap-2 w-full mt-auto">
        <img
          src={authUser?.profilePic || "./profile.png"}
          alt="profile picture"
          className="rounded-full h-10 w-10 object-cover"
        />
        <div className="flex flex-col items-start justify-center ">
          <p>{authUser?.fullname}</p>
          
            <p className="text-green-600 text-xs">Online</p>
        
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
