import AdminCard from "../common/AdminCard";
import TextInput from "../common/TextInput";

export default function GeneralSettings({
    settings = {},
    onChange,
}) {
    return (
        <AdminCard title="General Information">

            <div className="grid md:grid-cols-2 gap-6">

                <TextInput
                    label="Company Name"
                    value={settings.company_name || ""}
                    onChange={(e) =>
                        onChange(
                            "company_name",
                            e.target.value
                        )
                    }
                />

                <TextInput
                    label="Company Tagline"
                    value={settings.company_tagline || ""}
                    onChange={(e) =>
                        onChange(
                            "company_tagline",
                            e.target.value
                        )
                    }
                />

                <TextInput
                    label="Company Email"
                    type="email"
                    value={settings.company_email || ""}
                    onChange={(e) =>
                        onChange(
                            "company_email",
                            e.target.value
                        )
                    }
                />

                <TextInput
                    label="Primary Phone"
                    value={settings.company_phone || ""}
                    onChange={(e) =>
                        onChange(
                            "company_phone",
                            e.target.value
                        )
                    }
                />

                <TextInput
                    label="WhatsApp"
                    value={settings.whatsapp || ""}
                    onChange={(e) =>
                        onChange(
                            "whatsapp",
                            e.target.value
                        )
                    }
                />

                <TextInput
                    label="City"
                    value={settings.city || ""}
                    onChange={(e) =>
                        onChange(
                            "city",
                            e.target.value
                        )
                    }
                />

                <TextInput
                    label="Country"
                    value={settings.country || ""}
                    onChange={(e) =>
                        onChange(
                            "country",
                            e.target.value
                        )
                    }
                />

            </div>

            <div className="mt-6">

                <label className="block mb-2 font-medium">
                    Company Address
                </label>

                <textarea
                    rows="3"
                    value={settings.address || ""}
                    onChange={(e) =>
                        onChange(
                            "address",
                            e.target.value
                        )
                    }
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Company Address"
                />

            </div>

            <div className="mt-6">

                <label className="block mb-2 font-medium">
                    About Company
                </label>

                <textarea
                    rows="5"
                    value={settings.about || ""}
                    onChange={(e) =>
                        onChange(
                            "about",
                            e.target.value
                        )
                    }
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Tell visitors about the company..."
                />

            </div>

        </AdminCard>
    );
}