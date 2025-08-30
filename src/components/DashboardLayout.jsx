// import { useState } from 'react';
// import { Link, Outlet, useNavigate } from 'react-router-dom';
// import { 
//   HomeIcon, 
//   UserCircleIcon, 
//   ChartBarIcon, 
//   ClipboardListIcon, 
//   UsersIcon, 
//   CogIcon, 
//   LogoutIcon, 
//   LoginIcon, 
//   UserAddIcon 
// } from '@heroicons/react/outline';

// const DashboardLayout = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const navigate = useNavigate();
//   const [user, setUser] = useState({
//     name: 'Admin User',
//     email: 'admin@example.com',
//     role: 'ADMIN'
//   });

//   const handleLogout = () => {
//     // Implement logout logic
//     navigate('/login');
  
//   };
//   // kuso dareye
// //   const { user, logout } = useAuth();
// // const handleLogout = () => {
// //   logout();
// //   navigate('/login');
// // };


//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-blue-800 text-white transition-all duration-300 flex flex-col`}>
//         <div className="p-4 flex items-center justify-between">
//           {sidebarOpen && <h1 className="text-xl font-bold">Voting System</h1>}
//           <button 
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="p-1 rounded-full hover:bg-blue-700"
//           >
//             {sidebarOpen ? '◀' : '▶'}
//           </button>
//         </div>
        
//         <nav className="flex-1 mt-6">
//           <SidebarLink 
//             icon={<HomeIcon className="h-6 w-6" />} 
//             text="Dashboard" 
//             to="/" 
//             sidebarOpen={sidebarOpen}
//           />
//           <SidebarLink 
//             icon={<UserCircleIcon className="h-6 w-6" />} 
//             text="Admin" 
//             to="/admin" 
//             sidebarOpen={sidebarOpen}
//           />
//           <SidebarLink 
//             icon={<ClipboardListIcon className="h-6 w-6" />} 
//             text="Polls" 
//             to="/polls" 
//             sidebarOpen={sidebarOpen}
//           />
//           <SidebarLink 
//             icon={<ChartBarIcon className="h-6 w-6" />} 
//             text="Votes" 
//             to="/votes" 
//             sidebarOpen={sidebarOpen}
//           />
//           <SidebarLink 
//             icon={<UsersIcon className="h-6 w-6" />} 
//             text="Candidates" 
//             to="/candidates" 
//             sidebarOpen={sidebarOpen}
//           />
//           <SidebarLink 
//             icon={<ClipboardListIcon className="h-6 w-6" />} 
//             text="Poll List" 
//             to="/poll-list" 
//             sidebarOpen={sidebarOpen}
//           />
//           <SidebarLink 
//             icon={<ChartBarIcon className="h-6 w-6" />} 
//             text="Vote Results" 
//             to="/vote-results" 
//             sidebarOpen={sidebarOpen}
//           />
//           <SidebarLink 
//             icon={<UserCircleIcon className="h-6 w-6" />} 
//             text="Profile" 
//             to="/profile" 
//             sidebarOpen={sidebarOpen}
//           />
          
//           {!user ? (
//             <>
//               <SidebarLink 
//                 icon={<LoginIcon className="h-6 w-6" />} 
//                 text="Login" 
//                 to="/login" 
//                 sidebarOpen={sidebarOpen}
//               />
//               <SidebarLink 
//                 icon={<UserAddIcon className="h-6 w-6" />} 
//                 text="Register" 
//                 to="/register" 
//                 sidebarOpen={sidebarOpen}
//               />
//             </>
//           ) : (
//             <button
//               onClick={handleLogout}
//               className="flex items-center w-full p-3 text-left hover:bg-blue-700"
//             >
//               <LogoutIcon className="h-6 w-6" />
//               {sidebarOpen && <span className="ml-3">Logout</span>}
//             </button>
//           )}
//         </nav>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Header */}
//         <header className="bg-white shadow-sm z-10">
//           <div className="flex items-center justify-between p-4">
//             <h2 className="text-xl font-semibold text-gray-800">Voting Dashboard</h2>
//             <div className="flex items-center space-x-4">
//               <span className="text-gray-600">{user?.name}</span>
//               <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
//                 {user?.name.charAt(0)}
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Main Panel */}
//         <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// const SidebarLink = ({ icon, text, to, sidebarOpen }) => (
//   <Link 
//     to={to} 
//     className="flex items-center p-3 hover:bg-blue-700"
//   >
//     {icon}
//     {sidebarOpen && <span className="ml-3">{text}</span>}
//   </Link>
// );

// export default DashboardLayout;
//update lagu soo dareye
import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';  // Import useAuth
import { 
  HomeIcon, 
  UserCircleIcon, 
  ChartBarIcon, 
  ClipboardListIcon, 
  UsersIcon, 
  LogoutIcon, 
  LoginIcon, 
  UserAddIcon 
} from '@heroicons/react/outline';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const { user, logout } = useAuth();  // Get user and logout from context

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-blue-800 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">Voting System</h1>}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 rounded-full hover:bg-blue-700"
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        
        <nav className="flex-1 mt-6">
          <SidebarLink 
            icon={<HomeIcon className="h-6 w-6" />} 
            text="Dashboard" 
            to="/" 
            sidebarOpen={sidebarOpen}
          />
          <SidebarLink 
            icon={<UserCircleIcon className="h-6 w-6" />} 
            text="Admin" 
            to="/admin" 
            sidebarOpen={sidebarOpen}
          />
          <SidebarLink 
            icon={<ClipboardListIcon className="h-6 w-6" />} 
            text="Polls" 
            to="/polls" 
            sidebarOpen={sidebarOpen}
          />
          <SidebarLink 
            icon={<ChartBarIcon className="h-6 w-6" />} 
            text="Votes" 
            to="/votes" 
            sidebarOpen={sidebarOpen}
          />
          <SidebarLink 
            icon={<UsersIcon className="h-6 w-6" />} 
            text="Candidates" 
            to="/candidates" 
            sidebarOpen={sidebarOpen}
          />
          <SidebarLink 
            icon={<ClipboardListIcon className="h-6 w-6" />} 
            text="Poll List" 
            to="/poll-list" 
            sidebarOpen={sidebarOpen}
          />
          <SidebarLink 
            icon={<ChartBarIcon className="h-6 w-6" />} 
            text="Vote Results" 
            to="/vote-results" 
            sidebarOpen={sidebarOpen}
          />
          <SidebarLink 
            icon={<UserCircleIcon className="h-6 w-6" />} 
            text="Profile" 
            to="/profile" 
            sidebarOpen={sidebarOpen}
          />
          
          {!user ? (
            <>
              <SidebarLink 
                icon={<LoginIcon className="h-6 w-6" />} 
                text="Login" 
                to="/login" 
                sidebarOpen={sidebarOpen}
              />
              <SidebarLink 
                icon={<UserAddIcon className="h-6 w-6" />} 
                text="Register" 
                to="/register" 
                sidebarOpen={sidebarOpen}
              />
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="flex items-center w-full p-3 text-left hover:bg-blue-700"
            >
              <LogoutIcon className="h-6 w-6" />
              {sidebarOpen && <span className="ml-3">Logout</span>}
            </button>
          )}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-xl font-semibold text-gray-800">Voting Dashboard</h2>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">{user?.name}</span>
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                {user?.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Main Panel */}
        <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const SidebarLink = ({ icon, text, to, sidebarOpen }) => (
  <Link 
    to={to} 
    className="flex items-center p-3 hover:bg-blue-700"
  >
    {icon}
    {sidebarOpen && <span className="ml-3">{text}</span>}
  </Link>
);

export default DashboardLayout;
