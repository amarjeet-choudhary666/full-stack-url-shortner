import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Stats = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      console.log('Fetching stats from:', '/v1/api/url/admin/stats');
      const response = await axios.get('/v1/api/url/admin/stats');
      console.log('Stats response received:', response.data);
      
      if (response.data.success) {
        setStats(response.data.data || []);
        console.log('Stats set:', response.data.data.length);
      } else {
        setError('Failed to fetch statistics: ' + response.data.message);
      }
      setError('');
    } catch (err) {
      console.error('Error fetching stats:', err);
      setError(`Failed to fetch statistics: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const deleteUrl = async (id, originalUrl) => {
    if (!confirm(`Are you sure you want to delete this URL?\n\n${originalUrl}`)) return;
    
    try {
      const response = await axios.delete(`/v1/api/url/delete/${id}`);
      if (response.data.success) {
        alert('URL deleted successfully!');
        fetchStats(); // Refresh the list
      }
    } catch (err) {
      console.error('Error deleting URL:', err);
      alert(`Failed to delete URL: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2">Loading statistics...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">{error}</p>
        <button 
          onClick={fetchStats}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  const totalVisits = stats.reduce((sum, url) => sum + url.visit_count, 0);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Statistics Dashboard</h2>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-800">Total URLs</h3>
          <p className="text-2xl font-bold text-blue-600">{stats.length}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-semibold text-green-800">Total Visits</h3>
          <p className="text-2xl font-bold text-green-600">{totalVisits}</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="font-semibold text-purple-800">Average Visits</h3>
          <p className="text-2xl font-bold text-purple-600">
            {stats.length > 0 ? Math.round(totalVisits / stats.length) : 0}
          </p>
        </div>
      </div>

      {/* URLs Table */}
      {stats.length === 0 ? (
        <p className="text-gray-600">No URLs found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-200 px-4 py-2 text-left">Original URL</th>
                <th className="border border-gray-200 px-4 py-2 text-left">Short Code</th>
                <th className="border border-gray-200 px-4 py-2 text-left">Visits</th>
                <th className="border border-gray-200 px-4 py-2 text-left">Created</th>
                <th className="border border-gray-200 px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((url) => (
                <tr key={url._id} className="hover:bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">
                    <a 
                      href={url.original_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 break-all"
                    >
                      {url.original_url.length > 50 
                        ? url.original_url.substring(0, 50) + '...' 
                        : url.original_url}
                    </a>
                  </td>
                  <td className="border border-gray-200 px-4 py-2 font-mono">
                    {url.short_code}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {url.visit_count}
                    </span>
                  </td>
                  <td className="border border-gray-200 px-4 py-2 text-sm text-gray-600">
                    {new Date(url.createdAt).toLocaleDateString()}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    <button 
                      onClick={() => deleteUrl(url._id, url.original_url)}
                      className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition-colors"
                      title="Delete URL"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      <button 
        onClick={fetchStats}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Refresh
      </button>
    </div>
  );
};

export default Stats;