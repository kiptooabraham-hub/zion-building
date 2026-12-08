import AdminCard from "../common/AdminCard";
import TextInput from "../common/TextInput";

export default function HeroSettings({
    settings = {},
    onChange,
}) {
    function handleImageChange(e) {
        if (
            e.target.files &&
            e.target.files.length > 0
        ) {
            onChange(
                "hero_image",
                e.target.files[0]
            );
        }
    }

    return (
        <AdminCard title="Homepage Hero">

            <div className="space-y-6">

                {/* HERO TITLE */}
                <TextInput
                    label="Hero Title"
                    value={settings.hero_title || ""}
                    onChange={(e) =>
                        onChange(
                            "hero_title",
                            e.target.value
                        )
                    }
                />

                {/* HERO SUBTITLE */}
                <div>
                    <label className="block mb-2 font-medium">
                        Hero Subtitle
                    </label>

                    <textarea
                        rows="4"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={
                            settings.hero_subtitle || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "hero_subtitle",
                                e.target.value
                            )
                        }
                        placeholder="Hero subtitle..."
                    />
                </div>

                {/* PRIMARY BUTTON */}
                <div className="grid md:grid-cols-2 gap-6">

                    <TextInput
                        label="Primary Button Text"
                        value={
                            settings.hero_primary_button ||
                            ""
                        }
                        onChange={(e) =>
                            onChange(
                                "hero_primary_button",
                                e.target.value
                            )
                        }
                    />

                    <TextInput
                        label="Primary Button Link"
                        value={
                            settings.hero_primary_link ||
                            ""
                        }
                        onChange={(e) =>
                            onChange(
                                "hero_primary_link",
                                e.target.value
                            )
                        }
                    />

                </div>

                {/* SECONDARY BUTTON */}
                <div className="grid md:grid-cols-2 gap-6">

                    <TextInput
                        label="Secondary Button Text"
                        value={
                            settings.hero_secondary_button ||
                            ""
                        }
                        onChange={(e) =>
                            onChange(
                                "hero_secondary_button",
                                e.target.value
                            )
                        }
                    />

                    <TextInput
                        label="Secondary Button Link"
                        value={
                            settings.hero_secondary_link ||
                            ""
                        }
                        onChange={(e) =>
                            onChange(
                                "hero_secondary_link",
                                e.target.value
                            )
                        }
                    />

                </div>

                {/* HERO IMAGE */}
                <div>

                    <label className="block mb-2 font-medium">
                        Hero Image
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full border border-gray-300 rounded-lg p-3"
                    />

                    {settings.hero_image &&
                        typeof settings.hero_image ===
                            "string" && (
                            <div className="mt-4">
                                <img
                                    src={settings.hero_image}
                                    alt="Hero"
                                    className="w-full max-h-64 object-cover rounded-lg"
                                />
                            </div>
                        )}

                </div>

            </div>

        </AdminCard>
    );
}