import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPreview() {

    return (

        <section className="bg-gray-100 py-24">

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 px-6">

                <div>

                    <h5 className="uppercase text-yellow-600 font-semibold">

                        Contact Us

                    </h5>

                    <h2 className="text-4xl font-bold mt-4">

                        Let's Build Together

                    </h2>

                    <div className="space-y-8 mt-10">

                        <div className="flex gap-5">

                            <Phone />

                            <div>

                                <h4 className="font-bold">

                                    Phone

                                </h4>

                                <p>+254 792 794 712</p>

                            </div>

                        </div>

                        <div className="flex gap-5">

                            <Mail />

                            <div>

                                <h4 className="font-bold">

                                    Email

                                </h4>

                                <p>info@zionbuilding.co.ke</p>

                            </div>

                        </div>

                        <div className="flex gap-5">

                            <MapPin />

                            <div>

                                <h4 className="font-bold">

                                    Office

                                </h4>

                                <p>Nairobi, Kenya</p>

                            </div>

                        </div>

                    </div>

                </div>

                <iframe

                    title="Google Map"

                    className="rounded-xl shadow-lg w-full h-[450px]"

                    src="https://www.google.com/maps?q=Nairobi,Kenya&output=embed"

                />

            </div>

        </section>

    );

}