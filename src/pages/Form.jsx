import { useState, useEffect } from "react";
import { getUsers, saveUsers } from "../utils/storage";
import { useNavigate, useLocation } from "react-router-dom";

const Form = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editUser = location.state?.user;

  const [form, setForm] = useState({
    id: Date.now(),
    name: "",
    email: "",
    age: "",
    password: "",
    phone: "",
    city: "",
  });

  useEffect(() => {
    if (editUser) setForm(editUser);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let users = getUsers();

    if (editUser) {
      users = users.map((u) =>
        u.id === form.id ? form : u
      );
    } else {
      users.push(form);
    }

    saveUsers(users);
    navigate("/display");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 via-purple-900 to-black text-white">

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">
          {editUser ? "✏️ Edit User" : "➕ Add User"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {["name","email","age","password","phone","city"].map((field) => (
            <input
              key={field}
              type="text"
              name={field}
              placeholder={field.toUpperCase()}
              value={form[field]}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          ))}

          <button className="w-full bg-purple-600 hover:bg-purple-700 transition py-3 rounded-lg font-semibold shadow-lg">
            {editUser ? "Update User" : "Add User"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Form;