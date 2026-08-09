import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
  
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
                                               
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');        
    alert('Logged out successfully!');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#7656B8] flex items-center justify-center p-4 mt-[-2%]">
      <div className="w-full max-w-2xl bg-[#7656B8] border-2 border-[#8C4382] rounded-3xl p-8 shadow-2xl">
        
        {/* Header / Avatar */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-[#6B4AA8] border-4 border-[#A14B8E] flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-4">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <h2 className="text-2xl font-bold text-white">{user.name || "User Name"}</h2>
          <span className="px-3 py-1 bg-[#6B4AA8] text-purple-200 text-xs rounded-full mt-2 capitalize border border-[#A14B8E]">
            Role: {user.role || "user"}
          </span>
        </div>

        {/* Profile Information */}
        <div className="space-y-4 mb-8">
          <div className="bg-[#6B4AA8] border border-[#A14B8E] rounded-xl p-4">
            <label className="text-xs text-gray-300 block mb-1">Full Name</label>
            <p className="text-white font-medium">{user.name || "N/A"}</p>
          </div>

          <div className="bg-[#6B4AA8] border border-[#A14B8E] rounded-xl p-4">
            <label className="text-xs text-gray-300 block mb-1">Email Address</label>
            <p className="text-white font-medium">{user.email || "N/A"}</p>
          </div>

          <div className="bg-[#6B4AA8] border border-[#A14B8E] rounded-xl p-4">
            <label className="text-xs text-gray-300 block mb-1">Account ID</label>
            <p className="text-white font-medium">#{user.id || "000"}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-[#6B4AA8] hover:bg-[#5a3e91] text-white font-semibold py-3 rounded-xl transition border border-[#A14B8E]"
          >
            Back to Home
          </button>
          
          <button
            onClick={handleLogout}
            className="w-full bg-[#7D296C] hover:bg-[#6c235d] text-white font-semibold py-3 rounded-xl transition"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}