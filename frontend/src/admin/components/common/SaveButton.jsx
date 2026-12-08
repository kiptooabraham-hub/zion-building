import { Save } from "lucide-react";

export default function SaveButton({
    loading,
    children = "Save Changes",
}) {
    return (
        <button
            type="submit"
            disabled={loading}
            className="
                inline-flex
                items-center
                gap-2
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-6
                py-3
                rounded-lg
                transition
                disabled:opacity-60
            "
        >
            <Save size={18} />

            {loading ? "Saving..." : children}
        </button>
    );
}