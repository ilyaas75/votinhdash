// import { useState, useEffect } from 'react';
// import { adminApi } from '../services/api';

// const AdminPanel = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const response = await adminApi.getUsers();
//         setUsers(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching users:', error);
//         setLoading(false);
//       }
//     };

//     fetchUsers();
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <h2 className="text-xl font-semibold mb-6">User Management</h2>
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {users.map((user) => (
//               <tr key={user.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.role}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
//                   <button className="text-red-600 hover:text-red-900">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminPanel;
// import { useState, useEffect } from 'react';
// import { adminApi } from '../services/api';

// const AdminPanel = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await adminApi.getUsers();
//       setUsers(response.data || []);
//     } catch (error) {
//       console.error('Error fetching users:', error);
//       setError(error.response?.data?.message || error.message || 'Failed to load users');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const retryFetch = () => {
//     fetchUsers();
//   };

//   if (loading) return <div className="text-center py-8">Loading users...</div>;
  
//   if (error) return (
//     <div className="text-center py-8">
//       <div className="text-red-600 mb-4">Error: {error}</div>
//       <button 
//         onClick={retryFetch}
//         className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//       >
//         Retry
//       </button>
//     </div>
//   );

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">User Management</h2>
//         <button 
//           onClick={fetchUsers}
//           className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
//         >
//           Refresh
//         </button>
//       </div>
      
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {users.map((user) => (
//               <tr key={user.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.role}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
//                   <button className="text-red-600 hover:text-red-900">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminPanel;
// import { useState, useEffect } from 'react';
// import { adminApi } from '../services/api';

// const AdminPanel = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [editingUser, setEditingUser] = useState(null);
//   const [formData, setFormData] = useState({ name: '', email: '', role: '' });
//   const [submitting, setSubmitting] = useState(false);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await adminApi.getUsers();
//       setUsers(response.data || []);
//     } catch (error) {
//       console.error('Error fetching users:', error);
//       setError(error.response?.data?.message || error.message || 'Failed to load users');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleEditClick = (user) => {
//     setEditingUser(user);
//     setFormData({ name: user.name, email: user.email, role: user.role });
//   };

//   const handleDeleteClick = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this user?')) return;
//     try {
//       await adminApi.deleteUser(id);
//       setUsers(users.filter((u) => u.id !== id));
//     } catch (error) {
//       console.error('Error deleting user:', error);
//       setError('Failed to delete user.');
//     }
//   };

//   const handleFormChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     if (!editingUser) return;
//     try {
//       setSubmitting(true);
//       await adminApi.updateUser(editingUser.id, formData);
//       setEditingUser(null);
//       fetchUsers();
//     } catch (error) {
//       console.error('Error updating user:', error);
//       setError('Failed to update user.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const retryFetch = () => fetchUsers();

//   if (loading) return <div className="text-center py-8">Loading users...</div>;

//   if (error) return (
//     <div className="text-center py-8">
//       <div className="text-red-600 mb-4">Error: {error}</div>
//       <button 
//         onClick={retryFetch}
//         className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//       >
//         Retry
//       </button>
//     </div>
//   );

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">User Management</h2>
//         <button 
//           onClick={fetchUsers}
//           className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
//         >
//           Refresh
//         </button>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {users.map((user) => (
//               <tr key={user.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{user.role}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <button 
//                     onClick={() => handleEditClick(user)}
//                     className="text-blue-600 hover:text-blue-900 mr-3"
//                   >
//                     Edit
//                   </button>
//                   <button 
//                     onClick={() => handleDeleteClick(user.id)}
//                     className="text-red-600 hover:text-red-900"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {editingUser && (
//         <form onSubmit={handleFormSubmit} className="mt-6 bg-gray-50 border p-4 rounded">
//           <h3 className="font-semibold mb-4">Edit User: {editingUser.name}</h3>

//           <div className="mb-3">
//             <label className="block text-sm font-medium">Name</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleFormChange}
//               className="w-full border p-2 rounded"
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="block text-sm font-medium">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleFormChange}
//               className="w-full border p-2 rounded"
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="block text-sm font-medium">Role</label>
//             <select
//               name="role"
//               value={formData.role}
//               onChange={handleFormChange}
//               className="w-full border p-2 rounded"
//             >
//               <option value="USER">USER</option>
//               <option value="ADMIN">ADMIN</option>
//             </select>
//           </div>

//           <div className="flex gap-2">
//             <button
//               type="submit"
//               disabled={submitting}
//               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//             >
//               {submitting ? 'Saving...' : 'Save'}
//             </button>
//             <button
//               type="button"
//               onClick={() => setEditingUser(null)}
//               className="px-4 py-2 border rounded text-gray-600"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}
//     </div>
//   );
// };

// export default AdminPanel;
import { useState, useEffect } from 'react';
import { adminApi } from '../services/api';
import { toast } from 'react-toastify';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'USER' });
  const [submitting, setSubmitting] = useState(false);

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name || '',
      email: user.email || '',
      role: user.role || 'USER',
    });
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await adminApi.deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
      toast.success('User deleted');
    } catch (err) {
      console.error('Delete failed:', err);
      setError('Failed to delete user');
      toast.error('Failed to delete user');
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!editingUser) return;

    const updatedUser = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      role: formData.role,
    };

    try {
      setSubmitting(true);
      await adminApi.updateUser(editingUser.id, updatedUser);
      setUsers(prev =>
        prev.map(u => (u.id === editingUser.id ? { ...u, ...updatedUser } : u))
      );
      toast.success('User updated');
      setEditingUser(null);
      setError(null);
    } catch (err) {
      console.error('Update failed:', err);
      setError('Failed to update user');
      toast.error('Failed to update user');
    } finally {
      setSubmitting(false);
    }
  };

  const retryFetch = () => fetchUsers();

  if (loading) return <div className="text-center py-8">Loading users...</div>;
  if (error) {
    return (
      <div className="text-center py-8 text-red-600">
        {error}
        <br />
        <button
          onClick={retryFetch}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">User Management</h2>
        <button
          onClick={fetchUsers}
          className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
        >
          Refresh
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map(user => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">{user.role}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => handleEditClick(user)}
                    className="text-blue-600 hover:text-blue-900 mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(user.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingUser && (
        <form onSubmit={handleFormSubmit} className="mt-6 bg-gray-50 border p-4 rounded">
          <h3 className="font-semibold mb-4">Edit User: {editingUser.name}</h3>

          <div className="mb-3">
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleFormChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleFormChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleFormChange}
              className="w-full border p-2 rounded"
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {submitting ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => setEditingUser(null)}
              className="px-4 py-2 border rounded text-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AdminPanel;


