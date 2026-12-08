import { ClipLoader } from "react-spinners";

export default function LoadingSpinner({
    size = 45,
    text = "Loading...",
}) {
    return (
        <div className="flex flex-col items-center justify-center py-20">

            <ClipLoader
                size={size}
                aria-label="Loading"
            />

            {text && (
                <p className="mt-4 text-sm text-gray-500">
                    {text}
                </p>
            )}

        </div>
    );
}