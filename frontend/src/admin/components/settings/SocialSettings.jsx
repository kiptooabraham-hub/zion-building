export default function SocialSettings({
    settings = {},
    onChange,
}) {
    return (
        <div className="bg-white rounded-xl shadow p-8">
            <h2 className="text-2xl font-bold mb-6">
                Social Media
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                {/* FACEBOOK */}
                <input
                    type="url"
                    name="facebook"
                    value={settings.facebook || ""}
                    onChange={(e) =>
                        onChange(
                            "facebook",
                            e.target.value
                        )
                    }
                    placeholder="Facebook URL"
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

                {/* INSTAGRAM */}
                <input
                    type="url"
                    name="instagram"
                    value={settings.instagram || ""}
                    onChange={(e) =>
                        onChange(
                            "instagram",
                            e.target.value
                        )
                    }
                    placeholder="Instagram URL"
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

                {/* LINKEDIN */}
                <input
                    type="url"
                    name="linkedin"
                    value={settings.linkedin || ""}
                    onChange={(e) =>
                        onChange(
                            "linkedin",
                            e.target.value
                        )
                    }
                    placeholder="LinkedIn URL"
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

                {/* TWITTER / X */}
                <input
                    type="url"
                    name="twitter"
                    value={settings.twitter || ""}
                    onChange={(e) =>
                        onChange(
                            "twitter",
                            e.target.value
                        )
                    }
                    placeholder="Twitter / X URL"
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

                {/* YOUTUBE */}
                <input
                    type="url"
                    name="youtube"
                    value={settings.youtube || ""}
                    onChange={(e) =>
                        onChange(
                            "youtube",
                            e.target.value
                        )
                    }
                    placeholder="YouTube URL"
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

                {/* TIKTOK */}
                <input
                    type="url"
                    name="tiktok"
                    value={settings.tiktok || ""}
                    onChange={(e) =>
                        onChange(
                            "tiktok",
                            e.target.value
                        )
                    }
                    placeholder="TikTok URL"
                    className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />

            </div>
        </div>
    );
}