import { useState, useEffect } from 'react';
import { pollApi } from '../services/api';
import PollForm from './PollForm';
import { useAuth } from '../context/AuthContext';

const Polls = () => {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [currentPoll, setCurrentPoll] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchPolls();
  }, []);

  const fetchPolls = async () => {
    try {
      setLoading(true);
      const response = await pollApi.getPolls();
      setPolls(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching polls:', error);
      setError('Failed to fetch polls. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setCurrentPoll(null);
    setShowForm(true);
  };

  const handleEdit = (poll) => {
    setCurrentPoll(poll);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this poll?')) return;
    
    try {
      await pollApi.deletePoll(id);
      setSuccess('Poll deleted successfully!');
      setTimeout(() => setSuccess(null), 3000);
      fetchPolls(); // Refresh the list after deletion
    } catch (error) {
      console.error('Error deleting poll:', error);
      setError('Failed to delete poll. Please try again.');
    }
  };

  const handleSubmit = async (pollData) => {
    try {
      const payload = {
        ...pollData,
        createdById: user?.id // Ensure createdById is included
      };
      if (currentPoll) {
        // Update existing poll
        await pollApi.updatePoll(currentPoll.id, payload);
        setSuccess('Poll updated successfully!');
      } else {
        // Create new poll
        await pollApi.createPoll(payload);
        setSuccess('Poll created successfully!');
      }
      setTimeout(() => setSuccess(null), 3000);
      setShowForm(false);
      fetchPolls(); // Refresh the list
    } catch (error) {
      console.error('Error saving poll:', error);
      setError(`Failed to ${currentPoll ? 'update' : 'create'} poll. Please try again.`);
    }
  };

  if (loading) return <div className="text-center py-8">Loading polls...</div>;

  return (
    <div className="bg-white shadow rounded-lg p-6">
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4" role="alert">
          <p>{success}</p>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Poll Management</h2>
        <button 
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Create New Poll
        </button>
      </div>

      {showForm && (
        <PollForm 
          poll={currentPoll} 
          onSubmit={handleSubmit} 
          onCancel={() => {
            setShowForm(false);
            setError(null);
          }} 
        />
      )}

      <div className="space-y-4">
        {polls.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No polls available. Create one to get started.
          </div>
        ) : (
          polls.map((poll) => (
            <div key={poll.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="font-medium text-lg">{poll.title}</h3>
              <p className="text-gray-600">{poll.description}</p>
              <div className="mt-2">
                <span className="text-sm text-gray-500">
                  Created by: {poll.createdByName || 'Unknown'} | 
                  Created at: {new Date(poll.createdAt).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center mt-3">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  poll.status === 'ACTIVE' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {poll.status}
                </span>
                <div className="space-x-2">
                  <button 
                    onClick={() => handleEdit(poll)}
                    className="text-blue-600 hover:text-blue-800 hover:underline"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(poll.id)}
                    className="text-red-600 hover:text-red-800 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Polls;