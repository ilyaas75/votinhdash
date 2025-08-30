// import { useState, useEffect } from 'react';
// import { authApi } from '../services/api';

// const Profile = () => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [editMode, setEditMode] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//   });

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const response = await authApi.getMe();
//         setUser(response.data);
//         setFormData({
//           name: response.data.name,
//           email: response.data.email,
//         });
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching user:', error);
//         setLoading(false);
//       }
//     };

//     fetchUser();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Update user logic here
//       setEditMode(false);
//     } catch (error) {
//       console.error('Error updating user:', error);
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6 max-w-2xl mx-auto">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">My Profile</h2>
//         {!editMode && (
//           <button 
//             onClick={() => setEditMode(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Edit Profile
//           </button>
//         )}
//       </div>

//       {editMode ? (
//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
//               Name
//             </label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-md"
//               required
//             />
//           </div>
          
//           <div className="mb-4">
//             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full p-2 border border-gray-300 rounded-md"
//               required
//             />
//           </div>
          
//           <div className="flex space-x-3">
//             <button
//               type="submit"
//               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//               Save Changes
//             </button>
//             <button
//               type="button"
//               onClick={() => setEditMode(false)}
//               className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       ) : (
//         <div className="space-y-4">
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Name</h3>
//             <p className="text-lg">{user.name}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Email</h3>
//             <p className="text-lg">{user.email}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Role</h3>
//             <p className="text-lg capitalize">{user.role.toLowerCase()}</p>
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Member Since</h3>
//             <p className="text-lg">
//               {new Date(user.createdAt).toLocaleDateString()}
//             </p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Profile;
// import { useState, useEffect } from 'react';
// import { authApi } from '../services/api';

// const Profile = () => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null); // Track API errors
//   const [editMode, setEditMode] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//   });

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const response = await authApi.getMe();
//         setUser(response.data);
//         setFormData({
//           name: response.data.name || '', // Fallback for empty name
//           email: response.data.email || '', // Fallback for empty email
//         });
//       } catch (error) {
//         console.error('Error fetching user:', error);
//         setError('Failed to load profile data'); // Set error message
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUser();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // Update user logic here
//       setEditMode(false);
//     } catch (error) {
//       console.error('Error updating user:', error);
//       setError('Failed to update profile');
//     }
//   };

//   // Show loading state
//   if (loading) return <div className="text-center py-8">Loading profile...</div>;

//   // Show error state
//   if (error) return <div className="text-center py-8 text-red-500">{error}</div>;

//   // Show empty state if user is null (API failed but no error caught)
//   if (!user) return <div className="text-center py-8">No profile data available</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6 max-w-2xl mx-auto">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">My Profile</h2>
//         {!editMode && (
//           <button 
//             onClick={() => setEditMode(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Edit Profile
//           </button>
//         )}
//       </div>

//       {editMode ? (
//         <form onSubmit={handleSubmit}>
//           {/* ... (existing form code) ... */}
//         </form>
//       ) : (
//         <div className="space-y-4">
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Name</h3>
//             <p className="text-lg">{user.name || 'Not provided'}</p> {/* Fallback */}
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Email</h3>
//             <p className="text-lg">{user.email || 'Not provided'}</p> {/* Fallback */}
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Role</h3>
//             <p className="text-lg capitalize">{user.role?.toLowerCase() || 'Unknown'}</p> {/* Optional chaining */}
//           </div>
          
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Member Since</h3>
//             <p className="text-lg">
//               {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
//             </p> {/* Fallback */}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Profile;
// updatecode dhameystrin

import 'react-toastify/dist/ReactToastify.css';
import { useState, useEffect } from 'react';
import { authApi } from '../services/api';
import { toast } from 'react-toastify';  // Haddii aadan hore u isticmaalin toastify, ku dar

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await authApi.getMe();
        setUser(response.data);
        setFormData({
          name: response.data.name || '',
          email: response.data.email || '',
        });
      } catch (error) {
        console.error('Error fetching user:', error);
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await authApi.updateUser({
        name: formData.name,
        email: formData.email,
      });
      toast.success('Profile updated');
      setUser(response.data);
      setEditMode(false);
      setError(null);
    } catch (error) {
      console.error('Error updating user:', error);
      setError('Failed to update profile');
      toast.error('Failed to update profile. Please try again.');
    }
  };

  if (loading) return <div className="text-center py-8">Loading profile...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error}</div>;
  if (!user) return <div className="text-center py-8">No profile data available</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">My Profile</h2>
        {!editMode && (
          <button 
            onClick={() => setEditMode(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit Profile
          </button>
        )}
      </div>

      {editMode ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="name">Name</label>
            <input 
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email</label>
            <input 
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => {
                setEditMode(false);
                setFormData({ name: user.name, email: user.email });
                setError(null);
              }}
              className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Name</h3>
            <p className="text-lg">{user.name || 'Not provided'}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Email</h3>
            <p className="text-lg">{user.email || 'Not provided'}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Role</h3>
            <p className="text-lg capitalize">{user.role?.toLowerCase() || 'Unknown'}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">Member Since</h3>
            <p className="text-lg">
              {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
