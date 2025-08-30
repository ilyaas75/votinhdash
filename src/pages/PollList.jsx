// import { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { pollApi } from '../services/api';

// const PollList = () => {
//   const [polls, setPolls] = useState([]);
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

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="bg-white shadow rounded-lg p-6">
//       <h2 className="text-xl font-semibold mb-6">Available Polls</h2>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {polls.map((poll) => (
//           <div key={poll.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
//             <h3 className="font-medium text-lg mb-2">{poll.title}</h3>
//             <p className="text-gray-600 mb-4">{poll.description}</p>
//             <div className="flex justify-between items-center">
//               <span className={`px-2 py-1 text-xs rounded-full ${
//                 poll.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
//               }`}>
//                 {poll.status}
//               </span>
//               <Link 
//                 to={`/vote/${poll.id}`} 
//                 className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
//               >
//                 View Details
//               </Link>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default PollList;
//update code lagu sameeye
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pollApi } from '../services/api';

const PollList = () => {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const response = await pollApi.getPolls();
        setPolls(response.data);
      } catch (error) {
        console.error('Error fetching polls:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPolls();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-6">Available Polls</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {polls.map((poll) => (
          <div key={poll.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
            <h3 className="font-medium text-lg mb-2">{poll.title}</h3>
            <p className="text-gray-600 mb-4">{poll.description}</p>
            <div className="flex justify-between items-center">
              <span className={`px-2 py-1 text-xs rounded-full ${
                poll.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {poll.status}
              </span>
              <Link 
                to={`/vote/${poll.id}`}
                className={`px-3 py-1 rounded text-sm ${
                  poll.status === 'ACTIVE' ?
                    'bg-blue-600 text-white hover:bg-blue-700' :
                    'bg-gray-300 text-gray-600 cursor-not-allowed'
                }`}
                onClick={e => {
                  if (poll.status !== 'ACTIVE') {
                    e.preventDefault();
                  }
                }}
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PollList;
