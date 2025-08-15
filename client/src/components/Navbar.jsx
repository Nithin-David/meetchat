import { Bell, Drama, Home, LogOut } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import ThemeSelector from './ThemeSelector'
import { useAuthUser } from '../hooks/useAuthUser'
import useLogout from '../hooks/useLogout'

const Navbar = () => {
const {authUser} = useAuthUser();
const {logoutMutation} = useLogout();

 const location = useLocation();
 const isChatPage = location.pathname?.startsWith("/chat");

const handleLogout = () => {
    logoutMutation();
} 

  return (
    <nav className="w-full p-2 flex items-center justify-between gap-2">
      <div>
        {isChatPage && (
          <Link
            to={"/"}
            className="flex items-center justify-center space-x-4 text-[#8b46b9] text-2xl mb-4">
            <Drama color="#8b46b9" size={36} />
            <span>MeetChat</span>
          </Link>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Link to={'/'} className='block md:hidden'>
          <button className="btn btn-ghost rounded-full">
            <Home size={18} />
          </button>
        </Link>
        <Link to={"/notifications"}>
          <button className="btn btn-ghost rounded-full">
            <Bell size={18} />
          </button>
        </Link>

        <ThemeSelector />

        <img
          src={authUser?.profilePic || "./profile.png"}
          alt="profile picture"
          className="rounded-full h-10 w-10 object-cover"
        />

        <button onClick={handleLogout} className="btn btn-ghost rounded-full">
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar