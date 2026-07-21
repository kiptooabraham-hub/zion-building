import { useNavigate } from "react-router-dom";

export default function Topbar() {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/admin/login");

    }

    return (

        <header className="bg-white shadow px-8 py-4 flex justify-between items-center">

            <h2 className="text-2xl font-semibold">
                Dashboard
            </h2>

            <button
                onClick={logout}
                className="bg-red-600 text-white px-4 py-2 rounded"
            >
                Logout
            </button>

        </header>

    );

}