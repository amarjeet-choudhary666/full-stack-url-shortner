import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AllUrls = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      const response = await axios.get('/v1/api/url/admin/stats');
      if (response.data.success) {
        setUrls(response.data.data || []);
      }
      setError('');
    } catch (err) {
      setError('Failed to fetch URLs');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const deleteUrl = async (id, originalUrl) => {
    if (!confirm(`Delete this URL?\n\n${originalUrl}`)) return;
    
    try {
      const response = await axios.delete(`/v1/api/url/delete/${id}`);
      if (response.data.success) {
        alert('URL deleted successfully!');
        fetchUrls();
      }
    } catch (err) {
      console.error('Error deleting URL:', err);
      alert('Failed to delete URL');
    }
  };

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-gray-600">Loading URLs...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <svg className="mx-auto h-12 w-12 text-red-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading URLs</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchUrls}
            className="px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
          My URLs ({urls.length})
        </h2>
        <p className="text-gray-600">Manage and view all your shortened URLs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-2">Total URLs</h3>
          <p className="text-3xl font-bold">{urls.length}</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-2">Total Clicks</h3>
          <p className="text-3xl font-bold">{urls.reduce((sum, url) => sum + url.visit_count, 0)}</p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-2">Most Popular</h3>
          <p className="text-3xl font-bold">
            {urls.length > 0 ? Math.max(...urls.map(url => url.visit_count)) : 0}
          </p>
        </div>
      </div>

      {urls.length === 0 ? (
        <div className="text-center py-16">
          <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          <h3 className="text-xl font-medium text-gray-600 mb-2">No URLs found</h3>
          <p className="text-gray-500">Start by creating your first shortened URL</p>
        </div>
      ) : (
        <div className="space-y-4">
          {urls.map((url, index) => (
            <div key={url._id} className="bg-gray-50/80 rounded-2xl p-6 hover:bg-gray-100/80 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                      #{index + 1}
                    </span>
                    <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                      {url.visit_count} clicks
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(url.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">Original URL:</p>
                    <a 
                      href={url.original_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 break-all text-sm"
                    >
                      {url.original_url}
                    </a>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Short URL:</p>
                    <code className="bg-white px-3 py-2 rounded-lg text-sm font-mono border">
                      {window.location.origin}/v1/api/url/{url.short_code}
                    </code>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => copyToClipboard(`${window.location.origin}/v1/api/url/${url.short_code}`)}
                    className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors text-sm font-medium"
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </button>
                  
                  <a
                    href={`${window.location.origin}/v1/api/url/${url.short_code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors text-sm font-medium"
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Visit
                  </a>
                  
                  <button 
                    onClick={() => deleteUrl(url._id, url.original_url)}
                    className="flex items-center px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors text-sm font-medium"
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-8 text-center">
        <button 
          onClick={fetchUrls}
          className="px-6 py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors font-medium"
        >
          Refresh List
        </button>
      </div>
    </div>
  );
};

export default AllUrls;