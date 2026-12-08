export default function TextArea({

    label,

    name,

    value,

    onChange,

    rows = 5,

}) {

    return (

        <div>

            <label className="block mb-2 text-sm font-medium">

                {label}

            </label>

            <textarea

                name={name}

                value={value}

                rows={rows}

                onChange={onChange}

                className="w-full rounded-lg border border-gray-300 p-3"

            />

        </div>

    );

}