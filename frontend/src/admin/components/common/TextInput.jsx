export default function TextInput({
    label,
    value,
    onChange,
    type = "text",
}) {
    return (
        <div className="mb-5">

            <label className="block mb-2 font-medium">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={onChange}
                className="w-full border rounded-lg p-3"
            />

        </div>
    );
}