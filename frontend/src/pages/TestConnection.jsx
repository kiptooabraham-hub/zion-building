import { useState } from "react";

export default function TestConnection() {

    const [result, setResult] = useState("");

    async function testLogin() {

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/login",
                {
                    method: "POST",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: "admin@zionbuilding.co.ke",
                        password: "Admin@12345",
                    }),
                }
            );

            const data = await response.json();


            setResult(JSON.stringify(data, null, 4));

        } catch (error) {


            setResult(error.message);

        }

    }

    return (

        <div className="p-10">

            <h1 className="text-3xl font-bold mb-6">
                Backend Login Test
            </h1>

            <button
                onClick={testLogin}
                className="bg-blue-700 text-white px-6 py-3 rounded"
            >
                Test Login
            </button>

            <pre className="mt-6 bg-gray-100 p-4 rounded">
                {result}
            </pre>

        </div>

    );

}