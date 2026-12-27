import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    loginUser({ name, email });
    navigate("/dashboard/my-bookings");
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">
      <h2 className="text-2xl font-bold text-center text-gray-800">Create Account</h2>
      <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sabiha Sabnam" required />
      <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
      <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
      <Button type="submit" className="w-full">Create Account</Button>
      <p className="text-sm text-center text-gray-600">
        Already have an account?{" "}
        <Link to="/auth/login" className="text-blue-600 font-semibold hover:underline">Login</Link>
      </p>
    </form>
  );
};

export default Register;
