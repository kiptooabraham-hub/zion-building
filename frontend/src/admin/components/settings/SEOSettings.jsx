import AdminCard from "../common/AdminCard";

export default function SEOSettings({
    settings = {},
    onChange,
}) {
    return (
        <AdminCard title="SEO Settings">

            <div className="space-y-6">

                {/* WEBSITE TITLE */}
                <div>
                    <label className="block mb-2 font-medium">
                        Website Title
                    </label>

                    <input
                        type="text"
                        value={
                            settings.website_title || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "website_title",
                                e.target.value
                            )
                        }
                        placeholder="Website title"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                {/* META DESCRIPTION */}
                <div>
                    <label className="block mb-2 font-medium">
                        Meta Description
                    </label>

                    <textarea
                        rows="4"
                        value={
                            settings.meta_description || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "meta_description",
                                e.target.value
                            )
                        }
                        placeholder="Describe your website for search engines..."
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                {/* META KEYWORDS */}
                <div>
                    <label className="block mb-2 font-medium">
                        Meta Keywords
                    </label>

                    <textarea
                        rows="3"
                        value={
                            settings.meta_keywords || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "meta_keywords",
                                e.target.value
                            )
                        }
                        placeholder="building, plumbing, construction, Nairobi..."
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                {/* FOOTER TEXT */}
                <div>
                    <label className="block mb-2 font-medium">
                        Footer Text
                    </label>

                    <textarea
                        rows="3"
                        value={
                            settings.footer_text || ""
                        }
                        onChange={(e) =>
                            onChange(
                                "footer_text",
                                e.target.value
                            )
                        }
                        placeholder="Footer copyright or company information..."
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

            </div>

        </AdminCard>
    );
}