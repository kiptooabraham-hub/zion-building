import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const login = async (e) => {
        e.preventDefault();

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/login",
                {
                    method: "POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            if(response.ok){

                localStorage.setItem(
                    "token",
                    data.token
                );

                navigate("/admin/dashboard");

            }else{

                setError("Invalid credentials");

            }


        } catch(error){

            setError("Server connection failed");

        }

    };


    return (

        <div className="login-container">

            <h2>Admin Login</h2>


            {error && (
                <p>{error}</p>
            )}


            <form onSubmit={login}>

                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />


                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                />


                <button>
                    Login
                </button>


            </form>

        </div>

    );

}

export default AdminLogin;