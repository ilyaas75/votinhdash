// import { candidateApi } from '../services/api';
// import { useEffect, useState } from 'react';
// import { pollApi, voteApi, adminApi } from '../services/api';

// const Home = () => {
//   const [stats, setStats] = useState({
//     positions: 0,
//     voters: 0,
//     candidates: 0,
//     votes: 0,
//   });

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const [pollsRes, candidatesRes, votesRes, usersRes] = await Promise.all([
//           pollApi.getPolls(),
//           candidateApi.getCandidates(),
//           voteApi.getVotes(),
//           adminApi.getUsers(),
//         ]);

//         setStats({
//           positions: pollsRes.data.length,
//           voters: usersRes.data.length,
//           candidates: candidatesRes.data.length,
//           votes: votesRes.data.length,
//         });
//       } catch (error) {
//         console.error('Error fetching stats:', error);
//       }
//     };

//     fetchStats();
//   }, []);

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//       <StatCard 
//         title="No. of Positions" 
//         value={stats.positions} 
//         color="bg-red-100 text-red-800"
//       />
//       <StatCard 
//         title="Total Voters" 
//         value={stats.voters} 
//         color="bg-blue-100 text-blue-800"
//       />
//       <StatCard 
//         title="No. of Candidates" 
//         value={stats.candidates} 
//         color="bg-green-100 text-green-800"
//       />
//       <StatCard 
//         title="Voters Voted" 
//         value={stats.votes} 
//         color="bg-purple-100 text-purple-800"
//       />
//     </div>
//   );
// };

// const StatCard = ({ title, value, color }) => (
//   <div className={`p-6 rounded-lg shadow ${color}`}>
//     <h3 className="text-lg font-medium">{title}</h3>
//     <p className="text-3xl font-bold mt-2">{value}</p>
//     <a href="#" className="mt-4 inline-block text-sm font-medium">
//       More info 🔴
//     </a>
//   </div>
// );

// export default Home;
// import { useState, useEffect } from 'react';
// import { pollApi, candidateApi, voteApi, adminApi } from '../services/api';
// import StatCard from '../components/StatCard';

// const Home = () => {
//   const [stats, setStats] = useState({
//     positions: 0,
//     voters: 0,
//     candidates: 0,
//     votes: 0,
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchStats = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       const controller = new AbortController();
//       const timeoutId = setTimeout(() => controller.abort(), 15000);

//       const responses = await Promise.allSettled([
//         pollApi.getPolls({ signal: controller.signal }),
//         candidateApi.getCandidates({ signal: controller.signal }),
//         voteApi.getVotes({ signal: controller.signal }),
//         adminApi.getUsers({ signal: controller.signal }),
//       ]);

//       clearTimeout(timeoutId);

//       const successfulResponses = responses.filter(r => r.status === 'fulfilled');
//       if (successfulResponses.length !== responses.length) {
//         const errorMessages = responses
//           .filter(r => r.status === 'rejected')
//           .map(r => r.reason.message || 'Request failed');
//         throw new Error(errorMessages.join(', '));
//       }

//       const [pollsRes, candidatesRes, votesRes, usersRes] = responses.map(r => r.value);

//       setStats({
//         positions: pollsRes.data?.length || 0,
//         voters: usersRes.data?.length || 0,
//         candidates: candidatesRes.data?.length || 0,
//         votes: votesRes.data?.length || 0,
//       });
//     } catch (error) {
//       console.error('Error fetching stats:', error);
//       setError(error.message.includes('aborted') 
//         ? 'Request timed out. Server is not responding.'
//         : error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const retryFetch = () => {
//     fetchStats();
//   };

//   if (loading) return <div className="text-center py-8">Loading statistics...</div>;
  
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
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//       <StatCard 
//         title="No. of Positions" 
//         value={stats.positions} 
//         color="bg-red-100 text-red-800"
//       />
//       <StatCard 
//         title="Total Voters" 
//         value={stats.voters} 
//         color="bg-blue-100 text-blue-800"
//       />
//       <StatCard 
//         title="No. of Candidates" 
//         value={stats.candidates} 
//         color="bg-green-100 text-green-800"
//       />
//       <StatCard 
//         title="Voters Voted" 
//         value={stats.votes} 
//         color="bg-purple-100 text-purple-800"
//       />
//     </div>
//   );
// };

// export default Home;  // This is the crucial line that was missing
import { useState, useEffect } from 'react';
import { pollApi, voteApi, adminApi, candidateApi } from '../services/api';

const Home = () => {
  const [stats, setStats] = useState({
    polls: 0,
    voters: 0,
    candidates: 0,
    votes: 0,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [pollsRes, candidatesRes, votesRes, usersRes] = await Promise.all([
          pollApi.getPolls().catch((e) => {
            console.error('Polls API failed:', e);
            return { data: [] };
          }),
          candidateApi.getCandidates().catch((e) => {
            console.error('Candidates API failed:', e);
            return { data: [] };
          }),
          voteApi.getVotes().catch((e) => {
            console.error('Votes API failed:', e);
            return { data: [] };
          }),
          adminApi.getUsers().catch((e) => {
            console.error('Users API failed:', e);
            return { data: [] };
          }),
        ]);

        // Debug logs
        console.log('📊 Polls:', pollsRes.data);
        console.log('👤 Users:', usersRes.data);
        console.log('🧑‍💼 Candidates:', candidatesRes.data);
        console.log('✅ Votes:', votesRes.data);

        // Handle possible nested data structure (e.g., { data: { items: [] } })
        const safeLength = (res, nestedKey = null) => {
          if (!res || !res.data) return 0;
          return nestedKey
            ? Array.isArray(res.data[nestedKey])
              ? res.data[nestedKey].length
              : 0
            : Array.isArray(res.data)
            ? res.data.length
            : 0;
        };

        setStats({
          polls: safeLength(pollsRes),
          voters: safeLength(usersRes),
          candidates: safeLength(candidatesRes),
          votes: safeLength(votesRes),
        });
      } catch (err) {
        console.error('Unexpected error:', err);
        setError('Failed to load statistics. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const total = stats.polls + stats.voters + stats.candidates + stats.votes;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">📊 Voting System Summary</h2>

      {loading ? (
        <p className="text-gray-600">Loading statistics...</p>
      ) : error ? (
        <p className="text-red-600">⚠️ {error}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Available Polls" value={stats.polls} color="bg-yellow-100 text-yellow-800" />
            <StatCard title="Total Voters" value={stats.voters} color="bg-blue-100 text-blue-800" />
            <StatCard title="Registered Candidates" value={stats.candidates} color="bg-green-100 text-green-800" />
            <StatCard title="Votes Cast" value={stats.votes} color="bg-purple-100 text-purple-800" />
          </div>

          <div className="mt-8 grid grid-cols-1">
            <StatCard title="Total Entities (Sum of All)" value={total} color="bg-gray-100 text-gray-800" />
          </div>

          <div className="mt-4 text-sm text-gray-600">
            {stats.voters > 0 ? (
              <p>📦 <strong>{stats.votes}</strong> out of <strong>{stats.voters}</strong> voters have cast their votes.</p>
            ) : (
              <p>No voter data available yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const StatCard = ({ title, value, color }) => (
  <div className={`p-6 rounded-lg shadow ${color}`}>
    <h3 className="text-lg font-medium">{title}</h3>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

export default Home;



