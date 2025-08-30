

// function App() {
//   return (
//     <div className="App">
    
//     </div>
//   );
// }

// export default App;
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import DashboardLayout from './components/DashboardLayout';
// import AdminPanel from './pages/AdminPanel';
// import Polls from './pages/Polls';
// import Votes from './pages/Votes';
// import Candidates from './pages/Candidates';
// import PollList from './pages/PollList';
// import VoteResults from './pages/VoteResults';
// import Profile from './pages/Profile';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Home from './pages/Home';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/" element={<DashboardLayout />}>
//           <Route index element={<Home />} />
//           <Route path="admin" element={<AdminPanel />} />
//           <Route path="polls" element={<Polls />} />
//           <Route path="votes" element={<Votes />} />
//           <Route path="candidates" element={<Candidates />} />
//           <Route path="poll-list" element={<PollList />} />
//           <Route path="vote-results" element={<VoteResults />} />
//           <Route path="profile" element={<Profile />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import DashboardLayout from './components/DashboardLayout';

// // Import all components
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Home from './pages/Home';
// import AdminPanel from './pages/AdminPanel';
// import Polls from './pages/Polls';
// import Votes from './pages/Votes';
// import Candidates from './pages/Candidates';
// import PollList from './pages/PollList';
// import VoteResults from './pages/VoteResults';
// import Profile from './pages/Profile';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/" element={<DashboardLayout />}>
//             <Route index element={<Home />} />
//             <Route path="admin" element={<AdminPanel />} />
//             <Route path="polls" element={<Polls />} />
//             <Route path="votes" element={<Votes />} />
//             <Route path="candidates" element={<Candidates />} />
//             <Route path="poll-list" element={<PollList />} />
//             <Route path="vote-results" element={<VoteResults />} />
//             <Route path="profile" element={<Profile />} />
//           </Route>
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// // Add this export
// export default App;
//updte lagu soo darey
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import DashboardLayout from './components/DashboardLayout';
// import ProtectedRoute from './components/ProtectedRoute';  // Import ProtectedRoute

// // Import all pages
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Home from './pages/Home';
// import AdminPanel from './pages/AdminPanel';
// import Polls from './pages/Polls';
// import Votes from './pages/Votes';
// import Candidates from './pages/Candidates';
// import PollList from './pages/PollList';
// import VoteResults from './pages/VoteResults';
// import Profile from './pages/Profile';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           {/* Public routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* Protected routes under DashboardLayout */}
//           <Route element={<ProtectedRoute />}>
//             <Route path="/" element={<DashboardLayout />}>
//               <Route index element={<Home />} />
//               <Route path="polls" element={<Polls />} />
//               <Route path="votes" element={<Votes />} />
//               <Route path="candidates" element={<Candidates />} />
//               <Route path="poll-list" element={<PollList />} />
//               <Route path="vote-results" element={<VoteResults />} />
//               <Route path="profile" element={<Profile />} />

//               {/* Admin-only routes */}
//               <Route element={<ProtectedRoute roles={['ROLE_ADMIN']} />}>
//                 <Route path="admin" element={<AdminPanel />} />
//               </Route>
//             </Route>
//           </Route>
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import DashboardLayout from './components/DashboardLayout';
// import ProtectedRoute from './components/ProtectedRoute';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Home from './pages/Home';
// import AdminPanel from './pages/AdminPanel';
// import Polls from './pages/Polls';
// import Votes from './pages/Votes';
// import Candidates from './pages/Candidates';
// import PollList from './pages/PollList';
// import VoteResults from './pages/VoteResults';
// import Profile from './pages/Profile';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
          
//           <Route element={<ProtectedRoute />}>
//             <Route element={<DashboardLayout />}>
//               <Route path="/" element={<Home />} index />
//               <Route path="polls" element={<Polls />} />
//               <Route path="votes" element={<Votes />} />
//               <Route path="candidates" element={<Candidates />} />
//               <Route path="poll-list" element={<PollList />} />
//               <Route path="vote-results" element={<VoteResults />} />
//               <Route path="profile" element={<Profile />} />
              
//               <Route element={<ProtectedRoute roles={['ADMIN', 'ROLE_ADMIN']} />}>
//                 <Route path="admin" element={<AdminPanel />} />
//               </Route>
//             </Route>
//           </Route>
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import DashboardLayout from './components/DashboardLayout';
// import ProtectedRoute from './components/ProtectedRoute';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Home from './pages/Home';
// import AdminPanel from './pages/AdminPanel';
// import Unauthorized from './pages/Unauthorized';

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           {/* Public routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/unauthorized" element={<Unauthorized />} />

//           {/* Protected routes */}
//           <Route element={<ProtectedRoute />}>
//             <Route element={<DashboardLayout />}>
//               <Route path="/" element={<Home />} index />
              
//               {/* Admin-only routes */}
//               <Route element={<ProtectedRoute roles={['ROLE_ADMIN']} />}>
//                 <Route path="admin" element={<AdminPanel />} />
//               </Route>

//               {/* Other protected routes... */}
//             </Route>
//           </Route>
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'; // Added Navigate
import { AuthProvider } from './context/AuthContext';
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import  Home  from './pages/Home';
import AdminPanel from './pages/AdminPanel';
import Polls from './pages/Polls';
import Votes from './pages/Votes';
import Candidates from './pages/Candidates';
import PollList from './pages/PollList';
import VoteResults from './pages/VoteResults';
import Profile from './pages/Profile';
import Unauthorized from './pages/Unauthorized';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route index element={<Home />} />
              <Route path="polls" element={<Polls />} />
              <Route path="votes" element={<Votes />} />
              <Route path="candidates" element={<Candidates />} />
              <Route path="poll-list" element={<PollList />} />
              <Route path="vote-results" element={<VoteResults />} />
              <Route path="profile" element={<Profile />} />
              
              <Route element={<ProtectedRoute roles={['ROLE_ADMIN']} />}>
                <Route path="admin" element={<AdminPanel />} />
              </Route>
            </Route>
          </Route>

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;