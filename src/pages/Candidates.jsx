// import { useState, useEffect } from 'react';
// import { candidateApi } from '../services/api';

// const Candidates = () => {
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchCandidates = async () => {
//       try {
//         const response = await candidateApi.getCandidates();
//         setCandidates(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching candidates:', error);
//         setLoading(false);
//       }
//     };

//     fetchCandidates();
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">Candidate Management</h2>
//         <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
//           Add Candidate
//         </button>
//       </div>
      
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poll</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {candidates.map((candidate) => (
//               <tr key={candidate.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{candidate.name}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{candidate.poll?.title || 'Unknown'}</td>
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

// export default Candidates;
///update ugu dambeye 13-07-2025
// import { useState, useEffect } from 'react';
// import { candidateApi } from '../services/api';

// const Candidates = () => {
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newCandidate, setNewCandidate] = useState({
//     name: '',
//     polid: ''
//   });

//   useEffect(() => {
//     fetchCandidates();
//   }, []);

//   const fetchCandidates = async () => {
//     try {
//       const response = await candidateApi.getCandidates();
//       setCandidates(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching candidates:', error);
//       setLoading(false);
//     }
//   };

//   const handleAddCandidate = async () => {
//     try {
//       await candidateApi.createCandidate(newCandidate);
//       setShowAddModal(false);
//       setNewCandidate({ name: '', polid: '' });
//       fetchCandidates(); // Refresh the list
//     } catch (error) {
//       console.error('Error adding candidate:', error);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await candidateApi.deleteCandidate(id);
//       fetchCandidates(); // Refresh the list
//     } catch (error) {
//       console.error('Error deleting candidate:', error);
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">Candidate Management</h2>
//         <button 
//           onClick={() => setShowAddModal(true)}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Add Candidate
//         </button>
//       </div>
      
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poll</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {candidates.map((candidate) => (
//               <tr key={candidate.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{candidate.name}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{candidate.poll?.title || 'Unknown'}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
//                   <button 
//                     onClick={() => handleDelete(candidate.id)}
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

//       {/* Add Candidate Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-96">
//             <h3 className="text-lg font-semibold mb-4">Add New Candidate</h3>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Name</label>
//                 <input
//                   type="text"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
//                   value={newCandidate.name}
//                   onChange={(e) => setNewCandidate({...newCandidate, name: e.target.value})}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Poll ID</label>
//                 <input
//                   type="number"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
//                   value={newCandidate.polid}
//                   onChange={(e) => setNewCandidate({...newCandidate, polid: e.target.value})}
//                 />
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowAddModal(false)}
//                 className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddCandidate}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Candidates;
// import { useState, useEffect } from 'react';
// import { candidateApi } from '../services/api';

// const Candidates = () => {
//   const [candidates, setCandidates] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newCandidate, setNewCandidate] = useState({ name: '', polid: '' });

//   useEffect(() => {
//     fetchCandidates();
//   }, []);

//   const fetchCandidates = async () => {
//     try {
//       const response = await candidateApi.getCandidates();
//       setCandidates(response.data || []);
//     } catch (error) {
//       console.error('Error fetching candidates:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAddCandidate = async () => {
//     try {
//       await candidateApi.createCandidate(newCandidate);
//       setShowAddModal(false);
//       setNewCandidate({ name: '', polid: '' });
//       fetchCandidates();
//     } catch (error) {
//       console.error('Error adding candidate:', error);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await candidateApi.deleteCandidate(id);
//       fetchCandidates();
//     } catch (error) {
//       console.error('Error deleting candidate:', error);
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">Candidate Management</h2>
//         <button
//           onClick={() => setShowAddModal(true)}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Add Candidate
//         </button>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Name
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Poll
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {Array.isArray(candidates) && candidates.length > 0 ? (
//               candidates.map((candidate) => (
//                 <tr key={candidate.id}>
//                   <td className="px-6 py-4 whitespace-nowrap">{candidate.name}</td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     {candidate.poll?.title || 'Unknown'}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
//                     <button
//                       onClick={() => handleDelete(candidate.id)}
//                       className="text-red-600 hover:text-red-900"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="3" className="px-6 py-4 text-center text-gray-500">
//                   No candidates available
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-96">
//             <h3 className="text-lg font-semibold mb-4">Add New Candidate</h3>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Name</label>
//                 <input
//                   type="text"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
//                   value={newCandidate.name}
//                   onChange={(e) =>
//                     setNewCandidate({ ...newCandidate, name: e.target.value })
//                   }
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Poll ID</label>
//                 <input
//                   type="number"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
//                   value={newCandidate.polid}
//                   onChange={(e) =>
//                     setNewCandidate({ ...newCandidate, polid: e.target.value })
//                   }
//                 />
//               </div>
//             </div>
//             <div className="mt-6 flex justify-end space-x-3">
//               <button
//                 onClick={() => setShowAddModal(false)}
//                 className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleAddCandidate}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Candidates;
import { useState, useEffect } from 'react';
import { candidateApi } from '../services/api';

const Candidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCandidate, setNewCandidate] = useState({ name: '', pollId: '' });
  const [message, setMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await candidateApi.getCandidates();
      setCandidates(response.data || []);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCandidate = async () => {
    try {
      const payload = {
        name: newCandidate.name,
        pollId: Number(newCandidate.pollId),
      };
      await candidateApi.createCandidate(payload);
      setShowAddModal(false);
      setNewCandidate({ name: '', pollId: '' });
      fetchCandidates();
      setMessage('✅ Success Add');
      setErrorMessage(null);
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error('Error adding candidate:', error);
      setErrorMessage('❌ Not Found or Failed to Add');
      setMessage(null);
      setTimeout(() => setErrorMessage(null), 3000);
    }
  };

  const handleDelete = async (id) => {
    try {
      await candidateApi.deleteCandidate(id);
      fetchCandidates();
    } catch (error) {
      console.error('Error deleting candidate:', error);
    }
  };

  if (loading) return <div>Loading candidates...</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Candidate Management</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Candidate
        </button>
      </div>

      {message && <div className="mb-4 text-green-600 font-medium">{message}</div>}
      {errorMessage && <div className="mb-4 text-red-600 font-medium">{errorMessage}</div>}

      <div className="space-y-4">
        {Array.isArray(candidates) && candidates.length > 0 ? (
          candidates.map((candidate) => (
            <div key={candidate.id} className="border rounded p-4 shadow-sm">
              <p><strong>Name:</strong> {candidate.name}</p>
              <p><strong>Poll:</strong> {candidate.poll?.title || 'Unknown'}</p>
              <div className="mt-2 flex gap-4">
                <button
                  onClick={() => handleDelete(candidate.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No candidates available.</p>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Add New Candidate</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={newCandidate.name}
                  onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Poll ID</label>
                <input
                  type="number"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={newCandidate.pollId}
                  onChange={(e) => setNewCandidate({ ...newCandidate, pollId: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCandidate}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Candidates;

