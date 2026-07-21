import useServices from "../hooks/useServices";

export default function Services() {

    const { services, loading } = useServices();

    if (loading) {
        return (
            <div className="container mx-auto py-20">
                <h2 className="text-3xl font-bold">
                    Loading Services...
                </h2>
            </div>
        );
    }

    return (

        <div className="container mx-auto py-20">

            <h1 className="text-5xl font-bold mb-10">
                Our Services
            </h1>

            <div className="grid md:grid-cols-3 gap-8">

                {services.map(service => (

                    <div
                        key={service.id}
                        className="border rounded-xl p-6 shadow"
                    >

                        <h2 className="text-2xl font-bold mb-3">
                            {service.title}
                        </h2>

                        <p>
                            {service.short_description}
                        </p>

                    </div>

                ))}

            </div>

        </div>

    );

}