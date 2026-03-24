import { useEffect, useState } from "react";
import { getUsers, saveUsers, getDeletedUsers, saveDeletedUsers } from "../utils/storage";
import { useNavigate } from "react-router-dom";

const Display = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleDelete = (id) => {
    const deletedUser = users.find((u) => u.id === id);

    const newUsers = users.filter((u) => u.id !== id);
    setUsers(newUsers);
    saveUsers(newUsers);

    let deleted = getDeletedUsers();
    deleted.push(deletedUser);
    saveDeletedUsers(deleted);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-purple-900 to-black text-white p-6">

      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl p-6">

        <h1 className="text-3xl font-bold mb-6">👥 User List</h1>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead>
              <tr className="border-b border-white/20 text-gray-300">
                <th className="p-3">Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Phone</th>
                <th>Password</th>
                <th>City</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-white/10 hover:bg-white/5 transition">

                  <td className="p-3">{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.age}</td>
                  <td>{u.phone}</td>
                  <td>{u.password}</td>
                  <td>{u.city}</td>

                  <td className="text-center space-x-2">

                    <button
                      onClick={() => navigate("/form", { state: { user: u } })}
                      className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(u.id)}
                      className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default Display;