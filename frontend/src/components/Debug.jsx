import React, { useState } from 'react';
import axios from 'axios';

const Debug = () => {
  const [testResult, setTestResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setTestResult('Testing...');
    
    try {
      const response = await axios.get('/v1/api/url/test');
      setTestResult(`✅ Success: ${JSON.stringify(response.data, null, 2)}`);
    } catch (err) {
      setTestResult(`❌ Error: ${err.message}\nResponse: ${JSON.stringify(err.response?.data, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  const testStats = async () => {
    setLoading(true);
    setTestResult('Testing stats...');
    
    try {
      const response = await axios.get('/v1/api/url/admin/stats');
      setTestResult(`✅ Stats Success: ${JSON.stringify(response.data, null, 2)}`);
    } catch (err) {
      setTestResult(`❌ Stats Error: ${err.message}\nResponse: ${JSON.stringify(err.response?.data, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  const createTestUrl = async () => {
    setLoading(true);
    setTestResult('Creating test URL...');
    
    try {
      const response = await axios.post('/v1/api/url/', {
        original_url: 'https://www.example.com/test-' + Date.now()
      });
      setTestResult(`✅ URL Created: ${JSON.stringify(response.data, null, 2)}`);
    } catch (err) {
      setTestResult(`❌ Create Error: ${err.message}\nResponse: ${JSON.stringify(err.response?.data, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  const testDelete = async () => {
    setLoading(true);
    setTestResult('Testing delete functionality...');
    
    try {
      // First get all URLs to find one to delete
      const statsResponse = await axios.get('/v1/api/url/admin/stats');
      if (statsResponse.data.success && statsResponse.data.data.length > 0) {
        const urlToDelete = statsResponse.data.data[0];
        const deleteResponse = await axios.delete(`/v1/api/url/delete/${urlToDelete._id}`);
        setTestResult(`✅ Delete Success: ${JSON.stringify(deleteResponse.data, null, 2)}`);
      } else {
        setTestResult('❌ No URLs found to delete. Create a URL first.');
      }
    } catch (err) {
      setTestResult(`❌ Delete Error: ${err.message}\nResponse: ${JSON.stringify(err.response?.data, null, 2)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4">Backend Debug Panel</h2>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <button 
            onClick={testConnection}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            Test Connection
          </button>
          
          <button 
            onClick={createTestUrl}
            disabled={loading}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
          >
            Create Test URL
          </button>
          
          <button 
            onClick={testStats}
            disabled={loading}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50"
          >
            Test Stats
          </button>
          
          <button 
            onClick={testDelete}
            disabled={loading}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
          >
            Test Delete
          </button>
        </div>
        
        {testResult && (
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-bold mb-2">Test Result:</h3>
            <pre className="text-sm overflow-auto">{testResult}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default Debug;