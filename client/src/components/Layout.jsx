import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = ({ children, isSidebarShow = false }) => {
  return (
    <div className="h-dvh w-full flex items-start  opacity-100">
      {isSidebarShow && <Sidebar />}
      <div className="flex flex-col w-full ">
        <Navbar />

        <main>{children}</main>
      </div>
    </div>
  );
};

export default Layout;
