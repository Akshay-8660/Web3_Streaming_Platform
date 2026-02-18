import React, { useState } from "react";
import { User, Shield, Bell, LogOut } from "lucide-react";

const Settings = () => {
  const [name, setName] = useState("StreamChain User");
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    alert("Logged out successfully (demo)");
    window.location.href = "/";
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-10">

      {/* ================= PROFILE ================= */}
      <div className="bg-brand-panel p-6 rounded-2xl border border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <User className="text-brand-orange" />
          <h2 className="text-xl font-bold">Profile</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              value="user@streamchain.com"
              disabled
              className="w-full bg-black border border-gray-700 rounded-lg p-3 text-gray-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black border border-gray-700 rounded-lg p-3"
            />
          </div>
        </div>
      </div>

      {/* ================= SECURITY ================= */}
      <div className="bg-brand-panel p-6 rounded-2xl border border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="text-brand-orange" />
          <h2 className="text-xl font-bold">Security</h2>
        </div>

        <div className="space-y-3 text-sm">
          <p>
            Multi-Factor Authentication:{" "}
            <span className="text-green-400 font-bold">Enabled</span>
          </p>

          <button
            className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
            onClick={() => alert("Password change flow (demo)")}
          >
            Change Password
          </button>
        </div>
      </div>

      {/* ================= PREFERENCES ================= */}
      <div className="bg-brand-panel p-6 rounded-2xl border border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="text-brand-orange" />
          <h2 className="text-xl font-bold">Preferences</h2>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Email Notifications</p>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`px-4 py-2 rounded-full text-sm font-bold ${
              notifications
                ? "bg-brand-orange text-white"
                : "bg-gray-700 text-gray-300"
            }`}
          >
            {notifications ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      {/* ================= LOGOUT ================= */}
      <div className="flex justify-end">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Settings;
