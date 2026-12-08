import AdminCard from "../common/AdminCard";

export default function BrandingSettings({
    settings = {},
    onChange,
}) {
    function handleFile(e) {
        const { name, files } = e.target;

        if (files && files.length > 0) {
            onChange(name, files[0]);
        }
    }

    return (
        <AdminCard title="Branding">

            <div className="grid md:grid-cols-2 gap-6">

                {/* LOGO */}
                <div>
                    <label className="block mb-2 font-medium">
                        Company Logo
                    </label>

                    <input
                        type="file"
                        name="logo"
                        accept="image/*"
                        onChange={handleFile}
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />

                    {settings.logo &&
                        typeof settings.logo === "string" && (
                            <div className="mt-3">
                                <img
                                    src={settings.logo}
                                    alt="Company Logo"
                                    className="h-20 object-contain"
                                />
                            </div>
                        )}
                </div>

                {/* FAVICON */}
                <div>
                    <label className="block mb-2 font-medium">
                        Favicon
                    </label>

                    <input
                        type="file"
                        name="favicon"
                        accept="image/*"
                        onChange={handleFile}
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />

                    {settings.favicon &&
                        typeof settings.favicon === "string" && (
                            <div className="mt-3">
                                <img
                                    src={settings.favicon}
                                    alt="Favicon"
                                    className="h-16 w-16 object-contain"
                                />
                            </div>
                        )}
                </div>

                {/* FOOTER LOGO */}
                <div className="md:col-span-2">
                    <label className="block mb-2 font-medium">
                        Footer Logo
                    </label>

                    <input
                        type="file"
                        name="footer_logo"
                        accept="image/*"
                        onChange={handleFile}
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />

                    {settings.footer_logo &&
                        typeof settings.footer_logo === "string" && (
                            <div className="mt-3">
                                <img
                                    src={settings.footer_logo}
                                    alt="Footer Logo"
                                    className="h-20 object-contain"
                                />
                            </div>
                        )}
                </div>

            </div>

        </AdminCard>
    );
}