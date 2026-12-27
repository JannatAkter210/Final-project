import { Link } from "react-router-dom";

const Login = () => {
  const handleLogin = (e) => {
    e.preventDefault();
    // এখানে আপনার লগইন লজিক বা Firebase/Backend API যোগ করবেন
    console.log("Login submitted");
  };

  return (
    <form onSubmit={handleLogin} className="space-y-4">
      <h2 className="text-2xl font-bold text-center text-gray-800">Login</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input type="email" required className="w-full border p-2 rounded mt-1" placeholder="you@example.com" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Password</label>
        <input type="password" required className="w-full border p-2 rounded mt-1" placeholder="••••••••" />
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        Sign In
      </button>
      <p className="text-sm text-center text-gray-600">
        Don't have an account?{" "}
        <Link to="/auth/register" className="text-blue-600 hover:underline">Register</Link>
      </p>
    </form>
  );
};

export default Login;

