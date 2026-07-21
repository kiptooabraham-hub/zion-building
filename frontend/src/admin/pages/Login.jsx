import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function login(e) {
    e.preventDefault();

    setLoading(true);

    try {
        const response = await fetch("http://127.0.0.1:8000/api/login", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                password,
            }),
        });

        const data = await response.json();


        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        localStorage.setItem("token", data.data.token);
        localStorage.setItem("user", JSON.stringify(data.data.user));

        alert("Login successful!");

        navigate("/admin");

    } catch (error) {


        alert(error.message);

    } finally {

        setLoading(false);

    }
}
       
    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">


            <form
                onSubmit={login}
                className="bg-white p-8 rounded shadow w-[400px]"
            >

                <h1 className="text-3xl font-bold mb-8">
                    Zion Admin Login
                </h1>


                <input

                    type="email"
                    className="border w-full p-3 mb-4 rounded"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}

                />


                <input

                    type="password"
                    className="border w-full p-3 mb-6 rounded"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}

                />


                <button

                    type="submit"
                    className="bg-blue-700 text-white w-full py-3 rounded"
                    disabled={loading}

                >

                    {loading ? "Logging in..." : "Login"}

                </button>


            </form>


        </div>

    );

}