import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-gray-900 via-purple-900 to-black text-white px-6 py-4 flex justify-between items-center shadow-lg border-b border-white/20">
      
      <h1 className="text-xl font-bold">User Manager</h1>

      <div className="space-x-6">
        <Link to="/">Home</Link>
        <Link to="/form">Add User</Link>
        <Link to="/display">Users</Link>
        <Link to="/deleted">Deleted</Link>
      </div>

    </nav>
  );
};

export default Navbar;