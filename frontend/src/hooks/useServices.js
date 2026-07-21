import { useEffect, useState } from "react";
import { getServices } from "../services/services";

export default function useServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getServices()
            .then((response) => {
                setServices(response.data ?? response);
            })
            .catch((error) => {
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return {
        services,
        loading,
    };
}