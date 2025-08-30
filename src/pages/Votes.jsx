// import { useState, useEffect } from 'react';
// import { voteApi } from '../services/api';

// const Votes = () => {
//   const [votes, setVotes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchVotes = async () => {
//       try {
//         const response = await voteApi.getVotes();
//         setVotes(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching votes:', error);
//         setLoading(false);
//       }
//     };

//     fetchVotes();
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <h2 className="text-xl font-semibold mb-6">Vote Records</h2>
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Voter</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Candidate</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poll</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {votes.map((vote) => (
//               <tr key={vote.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{vote.voter?.name || 'Unknown'}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{vote.candidate?.name || 'Unknown'}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{vote.poll?.title || 'Unknown'}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   {new Date(vote.createdAt).toLocaleDateString()}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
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

// export default Votes;
//update 13-07-2026
// import { useState, useEffect } from 'react';
// import { voteApi } from '../services/api';

// const Votes = () => {
//   const [votes, setVotes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [newVote, setNewVote] = useState({
//     userId: '',
//     candidateId: '',
//     pollId: ''
//   });

//   useEffect(() => {
//     fetchVotes();
//   }, []);

//   const fetchVotes = async () => {
//     try {
//       const response = await voteApi.getVotes();
//       setVotes(response.data);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching votes:', error);
//       setLoading(false);
//     }
//   };

//   const handleAddVote = async () => {
//     try {
//       // Convert IDs to numbers as required by the API
//       const voteData = {
//         userId: Number(newVote.userId),
//         candidateId: Number(newVote.candidateId),
//         pollId: Number(newVote.pollId)
//       };
      
//       await voteApi.createVote(voteData);
//       setShowAddModal(false);
//       setNewVote({ userId: '', candidateId: '', pollId: '' });
//       fetchVotes(); // Refresh the list
//     } catch (error) {
//       console.error('Error adding vote:', error);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await voteApi.deleteVote(id);
//       fetchVotes(); // Refresh the list
//     } catch (error) {
//       console.error('Error deleting vote:', error);
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-xl font-semibold">Vote Records</h2>
//         <button 
//           onClick={() => setShowAddModal(true)}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Add Vote
//         </button>
//       </div>
      
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Voter</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Candidate</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poll</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {votes.map((vote) => (
//               <tr key={vote.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{vote.voterName || 'Unknown'}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{vote.candidateName || 'Unknown'}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">{vote.pollTitle || 'Unknown'}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   {new Date(vote.createdAt).toLocaleString()}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <button 
//                     onClick={() => handleDelete(vote.id)}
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

//       {/* Add Vote Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-96">
//             <h3 className="text-lg font-semibold mb-4">Add New Vote</h3>
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">User ID</label>
//                 <input
//                   type="number"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
//                   value={newVote.userId}
//                   onChange={(e) => setNewVote({...newVote, userId: e.target.value})}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Candidate ID</label>
//                 <input
//                   type="number"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
//                   value={newVote.candidateId}
//                   onChange={(e) => setNewVote({...newVote, candidateId: e.target.value})}
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Poll ID</label>
//                 <input
//                   type="number"
//                   className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
//                   value={newVote.pollId}
//                   onChange={(e) => setNewVote({...newVote, pollId: e.target.value})}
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
//                 onClick={handleAddVote}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//               >
//                 Submit Vote
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Votes;
import { useState, useEffect } from 'react';
import { voteApi } from '../services/api';

const Votes = () => {
  const [votes, setVotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editVoteId, setEditVoteId] = useState(null);
  const [formData, setFormData] = useState({ userId: '', candidateId: '', pollId: '' });
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVotes();
  }, []);

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess(null);
        setError(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  const fetchVotes = async () => {
    try {
      const response = await voteApi.getVotes();
      setVotes(response.data);
    } catch (error) {
      console.error('Error fetching votes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddVote = async () => {
    try {
      const voteData = {
        userId: Number(formData.userId),
        candidateId: Number(formData.candidateId),
        pollId: Number(formData.pollId),
      };

      await voteApi.createVote(voteData);
      setSuccess("success of add");
      setError(null);
      setFormData({ userId: '', candidateId: '', pollId: '' });
      setShowAddModal(false);
      fetchVotes();
    } catch (error) {
      console.error('Error adding vote:', error);
      setError("not found success");
      setSuccess(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vote?')) return;
    try {
      await voteApi.deleteVote(id);
      fetchVotes();
    } catch (error) {
      console.error('Error deleting vote:', error);
      setError("not found success");
    }
  };

  const handleEdit = (vote) => {
    setEditVoteId(vote.id);
    setFormData({
      userId: vote.userId,
      candidateId: vote.candidateId,
      pollId: vote.pollId
    });
  };

  const handleUpdateVote = async () => {
    try {
      const updated = {
        userId: Number(formData.userId),
        candidateId: Number(formData.candidateId),
        pollId: Number(formData.pollId),
      };
      await voteApi.updateVote(editVoteId, updated);  // ✅ requires voteApi.updateVote defined
      setSuccess("success of update");
      setError(null);
      setEditVoteId(null);
      setFormData({ userId: '', candidateId: '', pollId: '' });
      fetchVotes();
    } catch (error) {
      console.error('Error updating vote:', error);
      setError("not found success");
      setSuccess(null);
    }
  };

  if (loading) return <div>Loading votes...</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6 space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Vote Records</h2>
        <button
          onClick={() => {
            setFormData({ userId: '', candidateId: '', pollId: '' });
            setShowAddModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Vote
        </button>
      </div>

      {success && <div className="text-green-600 font-medium">{success}</div>}
      {error && <div className="text-red-600 font-medium">{error}</div>}

      {/* Render votes without table */}
      {votes.map((vote) => (
        <div key={vote.id} className="border rounded p-4 shadow-sm">
          {editVoteId === vote.id ? (
            <>
              <div className="grid grid-cols-1 gap-2">
                <input
                  type="number"
                  placeholder="User ID"
                  value={formData.userId}
                  onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                  className="border p-2 rounded"
                />
                <input
                  type="number"
                  placeholder="Candidate ID"
                  value={formData.candidateId}
                  onChange={(e) => setFormData({ ...formData, candidateId: e.target.value })}
                  className="border p-2 rounded"
                />
                <input
                  type="number"
                  placeholder="Poll ID"
                  value={formData.pollId}
                  onChange={(e) => setFormData({ ...formData, pollId: e.target.value })}
                  className="border p-2 rounded"
                />
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={handleUpdateVote} className="bg-green-600 text-white px-3 py-1 rounded">
                  Save
                </button>
                <button onClick={() => setEditVoteId(null)} className="text-gray-600 px-3 py-1">
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <p><strong>Voter:</strong> {vote.voterName || vote.userId}</p>
              <p><strong>Candidate:</strong> {vote.candidateName || vote.candidateId}</p>
              <p><strong>Poll:</strong> {vote.pollTitle || vote.pollId}</p>
              <p><strong>Date:</strong> {new Date(vote.createdAt).toLocaleString()}</p>
              <div className="mt-3 flex gap-3">
                <button onClick={() => handleEdit(vote)} className="text-blue-600">Edit</button>
                <button onClick={() => handleDelete(vote.id)} className="text-red-600">Delete</button>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Add Vote Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Add New Vote</h3>
            <div className="space-y-4">
              <input
                type="number"
                placeholder="User ID"
                value={formData.userId}
                onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                placeholder="Candidate ID"
                value={formData.candidateId}
                onChange={(e) => setFormData({ ...formData, candidateId: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                placeholder="Poll ID"
                value={formData.pollId}
                onChange={(e) => setFormData({ ...formData, pollId: e.target.value })}
                className="w-full border p-2 rounded"
              />
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddVote}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Submit Vote
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Votes;

