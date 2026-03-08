import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { getUserById } from '../services/api';

const DetailPage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/");
      return;
    }

    getUserById(id)
      .then(response => {
        setUser(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id, navigate, isLoggedIn]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">Error: {error}</div>;
  }

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">User not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => navigate('/main')}
          className="mb-6 bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition duration-200"
        >
          Back to Main Page
        </button>
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">User Details</h2>
          <div className="space-y-4">
            <div>
              <p className="text-gray-600 font-semibold">Name:</p>
              <p className="text-lg text-gray-800">{user.name}</p>
            </div>
            <div>
              <p className="text-gray-600 font-semibold">Email:</p>
              <p className="text-lg text-gray-800">{user.email}</p>
            </div>
            <div>
              <p className="text-gray-600 font-semibold">Phone:</p>
              <p className="text-lg text-gray-800">{user.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;