import { useEffect, useState } from "react";
import { getDeletedUsers, saveDeletedUsers, getUsers, saveUsers } from "../utils/storage";

const Deleted = () => {
  const [deletedUsers, setDeletedUsers] = useState([]);

  useEffect(() => {
    setDeletedUsers(getDeletedUsers());
  }, []);

  const handleRestore = (user) => {
    let users = getUsers();
    users.push(user);
    saveUsers(users);

    let updated = deletedUsers.filter((u) => u.id !== user.id);
    setDeletedUsers(updated);
    saveDeletedUsers(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-purple-900 to-black text-white p-6">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">🗑️ Recently Deleted</h1>

        {deletedUsers.length === 0 ? (
          <p className="text-gray-400">No deleted users</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {deletedUsers.map((u) => (
              <div key={u.id} className="bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-xl shadow-lg hover:scale-105 transition">

                <h2 className="text-lg font-semibold">{u.name}</h2>
                <p className="text-gray-300 text-sm">{u.email}</p>

                <button
                  onClick={() => handleRestore(u)}
                  className="mt-3 w-full bg-green-500 hover:bg-green-600 py-2 rounded-lg"
                >
                  Restore
                </button>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Deleted;