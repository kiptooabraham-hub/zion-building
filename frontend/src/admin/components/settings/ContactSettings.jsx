import AdminCard from "../common/AdminCard";

export default function ContactSettings({
    settings = {},
    onChange,
}) {
    return (
        <AdminCard title="Contact Information">

            <div className="grid md:grid-cols-2 gap-6">

                <div>
                    <label className="block mb-2 font-medium">
                        Primary Phone
                    </label>

                    <input
                        type="text"
                        value={
                            settings.company_phone || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "company_phone",
                                e.target.value
                            )
                        }
                        placeholder="Primary Phone"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        WhatsApp
                    </label>

                    <input
                        type="text"
                        value={
                            settings.whatsapp || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "whatsapp",
                                e.target.value
                            )
                        }
                        placeholder="WhatsApp Number"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={
                            settings.company_email || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "company_email",
                                e.target.value
                            )
                        }
                        placeholder="Company Email"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">
                        Address
                    </label>

                    <textarea
                        rows="3"
                        value={
                            settings.address || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "address",
                                e.target.value
                            )
                        }
                        placeholder="Company Address"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        City
                    </label>

                    <input
                        type="text"
                        value={
                            settings.city || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "city",
                                e.target.value
                            )
                        }
                        placeholder="City"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Country
                    </label>

                    <input
                        type="text"
                        value={
                            settings.country || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "country",
                                e.target.value
                            )
                        }
                        placeholder="Country"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">
                        Opening Hours
                    </label>

                    <textarea
                        rows="3"
                        value={
                            settings.opening_hours || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "opening_hours",
                                e.target.value
                            )
                        }
                        placeholder="Monday - Friday: 8:00 AM - 5:00 PM"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">
                        Google Maps Embed / URL
                    </label>

                    <textarea
                        rows="4"
                        value={
                            settings.google_map || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "google_map",
                                e.target.value
                            )
                        }
                        placeholder="Google Maps embed code or URL"
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

            </div>

        </AdminCard>
    );
}