export default function SettingsTabs({

    activeTab,

    setActiveTab,

}) {

    const tabs = [

        "general",

        "contact",

        "social",

        "seo",

        "appearance",

    ];

    return (

        <div className="flex flex-wrap gap-3 mb-8">

            {tabs.map(tab => (

                <button

                    key={tab}

                    onClick={() => setActiveTab(tab)}

                    className={`px-5 py-3 rounded-lg capitalize transition
                    ${
                        activeTab === tab
                            ? "bg-blue-700 text-white"
                            : "bg-gray-200 hover:bg-gray-300"
                    }`}

                >

                    {tab}

                </button>

            ))}

        </div>

    );

}