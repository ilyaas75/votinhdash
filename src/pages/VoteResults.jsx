// import { useState, useEffect } from 'react';
// import { pollApi } from '../services/api';

// const VoteResults = () => {
//   const [polls, setPolls] = useState([]);
//   const [selectedPoll, setSelectedPoll] = useState(null);
//   const [results, setResults] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPolls = async () => {
//       try {
//         const response = await pollApi.getPolls();
//         setPolls(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching polls:', error);
//         setLoading(false);
//       }
//     };

//     fetchPolls();
//   }, []);

//   const fetchResults = async (pollId) => {
//     try {
//       const response = await pollApi.getPollResults(pollId);
//       setResults(response.data);
//       setSelectedPoll(pollId);
//     } catch (error) {
//       console.error('Error fetching results:', error);
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <h2 className="text-xl font-semibold mb-6">Vote Results</h2>
      
//       <div className="mb-6">
//         <label htmlFor="poll-select" className="block text-sm font-medium text-gray-700 mb-2">
//           Select Poll
//         </label>
//         <select
//           id="poll-select"
//           className="block w-full p-2 border border-gray-300 rounded-md"
//           value={selectedPoll || ''}
//           onChange={(e) => fetchResults(e.target.value)}
//         >
//           <option value="">Select a poll</option>
//           {polls.map((poll) => (
//             <option key={poll.id} value={poll.id}>
//               {poll.title}
//             </option>
//           ))}
//         </select>
//       </div>

//       {results && (
//         <div>
//           <h3 className="text-lg font-medium mb-4">Results for {results.pollTitle}</h3>
          
//           <div className="space-y-4">
//             {results.candidates.map((candidate) => (
//               <div key={candidate.id} className="border rounded-lg p-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-medium">{candidate.name}</span>
//                   <span className="text-blue-600 font-medium">
//                     {candidate.voteCount} votes ({candidate.percentage}%)
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div 
//                     className="bg-blue-600 h-2.5 rounded-full" 
//                     style={{ width: `${candidate.percentage}%` }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default VoteResults;
// update lagu sameye
// import { useState, useEffect } from 'react';
// import { pollApi } from '../services/api';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// const VoteResults = () => {
//   const [polls, setPolls] = useState([]);
//   const [selectedPoll, setSelectedPoll] = useState('');
//   const [results, setResults] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [loadingResults, setLoadingResults] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchPolls = async () => {
//       try {
//         const response = await pollApi.getPolls();
//         setPolls(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching polls:', error);
//         setError('Failed to load polls');
//         setLoading(false);
//       }
//     };

//     fetchPolls();
//   }, []);

//   const fetchResults = async (pollId) => {
//     setSelectedPoll(pollId);
//     setResults(null);
//     if (!pollId) return;

//     setLoadingResults(true);
//     setError(null);
//     try {
//       const response = await pollApi.getPollResults(pollId);
//       setResults(response.data);
//     } catch (error) {
//       console.error('Error fetching results:', error);
//       setError('Failed to load results');
//     } finally {
//       setLoadingResults(false);
//     }
//   };

//   if (loading) return <div className="text-center py-8">Loading polls...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6 max-w-3xl mx-auto">
//       <h2 className="text-xl font-semibold mb-6">Vote Results</h2>
      
//       <div className="mb-6">
//         <label htmlFor="poll-select" className="block text-sm font-medium text-gray-700 mb-2">
//           Select Poll
//         </label>
//         <select
//           id="poll-select"
//           className="block w-full p-2 border border-gray-300 rounded-md"
//           value={selectedPoll}
//           onChange={(e) => fetchResults(e.target.value)}
//         >
//           <option value="">Select a poll</option>
//           {polls.map((poll) => (
//             <option key={poll.id} value={poll.id}>
//               {poll.title}
//             </option>
//           ))}
//         </select>
//       </div>

//       {loadingResults && <div className="text-center py-4">Loading results...</div>}

//       {error && <div className="text-center py-4 text-red-600">{error}</div>}

//       {results && (
//         <div>
//           <h3 className="text-lg font-medium mb-4">Results for {results.pollTitle}</h3>

//           <div className="space-y-4 mb-8">
//             {results.candidates.map((candidate) => (
//               <div key={candidate.id} className="border rounded-lg p-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-medium">{candidate.name}</span>
//                   <span className="text-blue-600 font-medium">
//                     {candidate.voteCount} votes ({candidate.percentage}%)
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div 
//                     className="bg-blue-600 h-2.5 rounded-full" 
//                     style={{ width: `${candidate.percentage}%` }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={results.candidates} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
//               <XAxis dataKey="name" />
//               <YAxis allowDecimals={false} />
//               <Tooltip />
//               <Bar dataKey="voteCount" fill="#3b82f6" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       )}
//     </div>
//   );
// };

// export default VoteResults;
// import { useState, useEffect } from 'react';
// import { pollApi } from '../services/api';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// const VoteResults = () => {
//   const [polls, setPolls] = useState([]);
//   const [selectedPoll, setSelectedPoll] = useState('');
//   const [results, setResults] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [loadingResults, setLoadingResults] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchPolls = async () => {
//       try {
//         const response = await pollApi.getPolls();
//         setPolls(response.data || []);
//       } catch (error) {
//         console.error('Error fetching polls:', error);
//         setError('Failed to load polls');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPolls();
//   }, []);

//   const fetchResults = async (pollId) => {
//     setSelectedPoll(pollId);
//     setResults(null);
//     if (!pollId) return;

//     setLoadingResults(true);
//     setError(null);
//     try {
//       const response = await pollApi.getPollResults(pollId);
//       setResults(response.data);
//     } catch (error) {
//       console.error('Error fetching results:', error);
//       setError('Failed to load results');
//     } finally {
//       setLoadingResults(false);
//     }
//   };

//   if (loading) return <div className="text-center py-8">Loading polls...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6 max-w-3xl mx-auto">
//       <h2 className="text-xl font-semibold mb-6">Vote Results</h2>

//       <div className="mb-6">
//         <label htmlFor="poll-select" className="block text-sm font-medium text-gray-700 mb-2">
//           Select Poll
//         </label>
//         <select
//           id="poll-select"
//           className="block w-full p-2 border border-gray-300 rounded-md"
//           value={selectedPoll}
//           onChange={(e) => fetchResults(e.target.value)}
//         >
//           <option value="">Select a poll</option>
//           {Array.isArray(polls) && polls.length > 0 ? (
//             polls.map((poll) => (
//               <option key={poll.id} value={poll.id}>
//                 {poll.title}
//               </option>
//             ))
//           ) : (
//             <option disabled>No polls available</option>
//           )}
//         </select>
//       </div>

//       {loadingResults && <div className="text-center py-4">Loading results...</div>}

//       {error && <div className="text-center py-4 text-red-600">{error}</div>}

//       {results && Array.isArray(results.candidates) && results.candidates.length > 0 && (
//         <div>
//           <h3 className="text-lg font-medium mb-4">Results for {results.pollTitle}</h3>

//           <div className="space-y-4 mb-8">
//             {results.candidates.map((candidate) => (
//               <div key={candidate.id} className="border rounded-lg p-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="font-medium">{candidate.name}</span>
//                   <span className="text-blue-600 font-medium">
//                     {candidate.voteCount} votes ({candidate.percentage}%)
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div
//                     className="bg-blue-600 h-2.5 rounded-full"
//                     style={{ width: `${candidate.percentage}%` }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart
//               data={results.candidates}
//               margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
//             >
//               <XAxis dataKey="name" />
//               <YAxis allowDecimals={false} />
//               <Tooltip />
//               <Bar dataKey="voteCount" fill="#3b82f6" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       )}
//     </div>
//   );
// };

// export default VoteResults;
// import { useState, useEffect } from 'react';
// import { pollApi } from '../services/api';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// const VoteResults = () => {
//   const [polls, setPolls] = useState([]);
//   const [selectedPoll, setSelectedPoll] = useState('');
//   const [results, setResults] = useState(null);
//   const [loadingPolls, setLoadingPolls] = useState(true);
//   const [loadingResults, setLoadingResults] = useState(false);
//   const [message, setMessage] = useState(null);

//   // Fetch available polls on load
//   useEffect(() => {
//     const fetchPolls = async () => {
//       try {
//         const res = await pollApi.getPolls();
//         setPolls(res.data || []);
//       } catch (err) {
//         console.error(err);
//         setMessage({ type: 'error', text: 'Failed to load polls.' });
//       } finally {
//         setLoadingPolls(false);
//       }
//     };
//     fetchPolls();
//   }, []);

//   // Fetch results when poll is selected
//   const fetchResults = async (pollId) => {
//     setSelectedPoll(pollId);
//     setResults(null);
//     setMessage(null);

//     if (!pollId) return;

//     try {
//       setLoadingResults(true);
//       const res = await pollApi.getPollResults(pollId);
//       if (!res.data || !res.data.candidates || res.data.candidates.length === 0) {
//         setMessage({ type: 'info', text: 'No candidates or results available for this poll.' });
//       } else {
//         setResults(res.data);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage({ type: 'error', text: 'Failed to load results.' });
//     } finally {
//       setLoadingResults(false);
//     }
//   };

//   return (
//     <div className="bg-white shadow rounded-lg p-6 max-w-3xl mx-auto">
//       <h2 className="text-xl font-semibold mb-6">Vote Results</h2>

//       {/* Poll Selection */}
//       <div className="mb-6">
//         <label htmlFor="poll-select" className="block text-sm font-medium text-gray-700 mb-2">
//           Select Poll
//         </label>
//         <select
//           id="poll-select"
//           className="block w-full p-2 border border-gray-300 rounded-md"
//           value={selectedPoll}
//           onChange={(e) => fetchResults(e.target.value)}
//         >
//           <option value="">-- Select a poll --</option>
//           {polls.map((poll) => (
//             <option key={poll.id} value={poll.id}>
//               {poll.title}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Feedback Messages */}
//       {loadingPolls && <div className="text-center text-gray-500">Loading polls...</div>}
//       {loadingResults && <div className="text-center text-blue-500">Loading results...</div>}
//       {message && (
//         <div className={`text-center mb-4 ${message.type === 'error' ? 'text-red-600' : 'text-gray-600'}`}>
//           {message.text}
//         </div>
//       )}

//       {/* Display Results */}
//       {results && results.candidates?.length > 0 && (
//         <div>
//           <h3 className="text-lg font-medium mb-4">Results for: {results.pollTitle}</h3>

//           {/* Progress bars */}
//           <div className="space-y-4 mb-8">
//             {results.candidates.map((candidate) => (
//               <div key={candidate.id} className="border rounded-lg p-4">
//                 <div className="flex justify-between mb-2 font-medium">
//                   <span>{candidate.name}</span>
//                   <span className="text-blue-600">
//                     {candidate.voteCount} votes ({candidate.percentage}%)
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 h-2 rounded-full">
//                   <div
//                     className="bg-blue-600 h-2 rounded-full"
//                     style={{ width: `${candidate.percentage}%` }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Chart */}
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={results.candidates}>
//               <XAxis dataKey="name" />
//               <YAxis allowDecimals={false} />
//               <Tooltip />
//               <Bar dataKey="voteCount" fill="#3b82f6" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       )}
//     </div>
//   );
// };

// export default VoteResults;
import { useState, useEffect } from 'react';
import { pollApi, candidateApi, voteApi } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const VoteResults = () => {
  const [polls, setPolls] = useState([]);
  const [selectedPoll, setSelectedPoll] = useState('');
  const [results, setResults] = useState(null);
  const [loadingPolls, setLoadingPolls] = useState(true);
  const [loadingResults, setLoadingResults] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const res = await pollApi.getPolls();
        setPolls(res.data || []);
      } catch (err) {
        console.error(err);
        setMessage({ type: 'error', text: 'Failed to load polls.' });
      } finally {
        setLoadingPolls(false);
      }
    };
    fetchPolls();
  }, []);

  const fetchResults = async (pollId) => {
    setSelectedPoll(pollId);
    setResults(null);
    setMessage(null);

    if (!pollId) return;

    try {
      setLoadingResults(true);

      // Fetch candidates and votes separately
      const [candidateRes, voteRes] = await Promise.all([
        candidateApi.getCandidatesByPoll(pollId),
        voteApi.getVotesByPoll(pollId),
      ]);

      const candidates = candidateRes.data || [];
      const votes = voteRes.data || [];

      if (candidates.length === 0) {
        setMessage({ type: 'info', text: 'No candidates found for this poll.' });
        return;
      }

      // Count votes per candidate
      const voteCounts = {};
      votes.forEach((v) => {
        const id = v.candidateId;
        voteCounts[id] = (voteCounts[id] || 0) + 1;
      });

      const totalVotes = votes.length;

      const enhancedCandidates = candidates.map((c) => {
        const count = voteCounts[c.id] || 0;
        return {
          ...c,
          voteCount: count,
          percentage: totalVotes === 0 ? 0 : ((count / totalVotes) * 100).toFixed(1),
        };
      });

      const pollTitle = polls.find(p => p.id === pollId)?.title || 'Unknown Poll';

      setResults({ candidates: enhancedCandidates, pollTitle });

      if (totalVotes === 0) {
        setMessage({ type: 'info', text: 'No votes cast yet for this poll.' });
      }

    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: 'Failed to load results.' });
    } finally {
      setLoadingResults(false);
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-6">📊 Vote Results by Poll</h2>

      <div className="mb-6">
        <label htmlFor="poll-select" className="block text-sm font-medium text-gray-700 mb-2">
          Select Poll
        </label>
        <select
          id="poll-select"
          className="block w-full p-2 border border-gray-300 rounded-md"
          value={selectedPoll}
          onChange={(e) => fetchResults(e.target.value)}
        >
          <option value="">-- Select a poll --</option>
          {polls.map((poll) => (
            <option key={poll.id} value={poll.id}>
              {poll.title}
            </option>
          ))}
        </select>
      </div>

      {loadingPolls && <div className="text-center text-gray-500">Loading polls...</div>}
      {loadingResults && <div className="text-center text-blue-500">Loading results...</div>}
      {message && (
        <div className={`text-center mb-4 ${message.type === 'error' ? 'text-red-600' : 'text-gray-600'}`}>
          {message.text}
        </div>
      )}

      {results && results.candidates?.length > 0 && (
        <div>
          <h3 className="text-lg font-medium mb-4">Results for: {results.pollTitle}</h3>

          <div className="space-y-4 mb-8">
            {results.candidates.map((candidate) => (
              <div key={candidate.id} className="border rounded-lg p-4">
                <div className="flex justify-between mb-2 font-medium">
                  <span>{candidate.name}</span>
                  <span className="text-blue-600">
                    {candidate.voteCount} votes ({candidate.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${candidate.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={results.candidates}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="voteCount" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default VoteResults;




