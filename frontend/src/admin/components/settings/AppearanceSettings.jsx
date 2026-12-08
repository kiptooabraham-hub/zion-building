export default function AppearanceSettings({

    form,

    handleChange,

}) {

    return (

        <div className="bg-white rounded-xl shadow p-8">

            <h2 className="text-2xl font-bold mb-6">

                Appearance

            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                <div>

                    <label className="block mb-2 font-medium">

                        Company Logo

                    </label>

                    <input
                        type="file"
                        name="logo"
                        onChange={handleChange}
                        className="w-full"
                    />

                    {form.logo_url && (

                        <img
                            src={form.logo_url}
                            alt="Logo"
                            className="mt-3 h-16 object-contain"
                        />

                    )}

                </div>

                <div>

                    <label className="block mb-2 font-medium">

                        Favicon

                    </label>

                    <input
                        type="file"
                        name="favicon"
                        onChange={handleChange}
                        className="w-full"
                    />

                    {form.favicon_url && (

                        <img
                            src={form.favicon_url}
                            alt="Favicon"
                            className="mt-3 h-10 w-10 object-contain"
                        />

                    )}

                </div>

                <div>

                    <label className="block mb-2 font-medium">

                        Hero Background Image

                    </label>

                    <input
                        type="file"
                        name="hero_image"
                        onChange={handleChange}
                        className="w-full"
                    />

                    {form.hero_image_url && (

                        <img
                            src={form.hero_image_url}
                            alt="Hero"
                            className="mt-3 h-32 rounded-lg object-cover"
                        />

                    )}

                </div>

                <div>

                    <label className="block mb-2 font-medium">

                        Footer Logo

                    </label>

                    <input
                        type="file"
                        name="footer_logo"
                        onChange={handleChange}
                        className="w-full"
                    />

                    {form.footer_logo_url && (

                        <img
                            src={form.footer_logo_url}
                            alt="Footer Logo"
                            className="mt-3 h-16 object-contain"
                        />

                    )}

                </div>

                <div>

                    <label className="block mb-2 font-medium">

                        Primary Brand Color

                    </label>

                    <input
                        type="color"
                        name="primary_color"
                        value={form.primary_color || "#1D4ED8"}
                        onChange={handleChange}
                        className="h-12 w-full"
                    />

                </div>

                <div>

                    <label className="block mb-2 font-medium">

                        Secondary Brand Color

                    </label>

                    <input
                        type="color"
                        name="secondary_color"
                        value={form.secondary_color || "#F59E0B"}
                        onChange={handleChange}
                        className="h-12 w-full"
                    />

                </div>

            </div>

        </div>

    );

}