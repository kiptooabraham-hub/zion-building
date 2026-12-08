export default function StatusBadge({ status }) {

    let color = "bg-gray-500";

    if (status === "Completed") {

        color = "bg-green-600";

    }

    if (status === "Ongoing") {

        color = "bg-yellow-500";

    }

    if (status === "Upcoming") {

        color = "bg-blue-600";

    }

    return (

        <span
            className={`${color} text-white px-3 py-1 rounded-full text-sm`}
        >

            {status}

        </span>

    );

}