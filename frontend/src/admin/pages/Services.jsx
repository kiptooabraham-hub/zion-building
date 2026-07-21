import { useEffect, useState } from "react";

import LoadingSpinner from "../components/LoadingSpinner";
import ServiceTable from "../components/ServiceTable";
import ServiceModal from "../components/ServiceModal";
import DeleteModal from "../components/DeleteModal";

import {
    getServices,
    createService,
    updateService,
    deleteService,
} from "../services/serviceService";

export default function Services() {

    const [services, setServices] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        loadServices();
    }, [search]);

    async function loadServices() {

        setLoading(true);

        try {

            const response = await getServices(search);

            setServices(response.data);

        } catch (error) {


            alert("Unable to load services.");

        } finally {

            setLoading(false);

        }

    }

    function handleCreate() {

        setSelectedService(null);

        setModalOpen(true);

    }

    function handleEdit(service) {

        setSelectedService(service);

        setModalOpen(true);

    }

    function handleDelete(service) {

        setSelectedService(service);

        setDeleteOpen(true);

    }

    async function saveService(formData) {

        setSaving(true);

        try {

            if (selectedService) {

                await updateService(
                    selectedService.id,
                    formData
                );

                alert("Service updated successfully.");

            } else {

                await createService(formData);

                alert("Service created successfully.");

            }

            setModalOpen(false);

            loadServices();

        } catch (error) {


            alert("Failed to save service.");

        } finally {

            setSaving(false);

        }

    }

    async function confirmDelete() {

        try {

            await deleteService(selectedService.id);

            alert("Service deleted successfully.");

            setDeleteOpen(false);

            loadServices();

        } catch (error) {


            alert("Unable to delete service.");

        }

    }

    return (

        <div className="space-y-8">

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">

                <div>

                    <h1 className="text-3xl font-bold">

                        Services Management

                    </h1>

                    <p className="text-gray-500">

                        Manage all company services.

                    </p>

                </div>

                <div className="flex gap-3">

                    <input
                        type="text"
                        placeholder="Search services..."
                        className="border rounded-lg px-4 py-2 w-72"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                    <button
                        onClick={handleCreate}
                        className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg"
                    >
                        + Add Service
                    </button>

                </div>

            </div>

            {loading ? (

                <LoadingSpinner />

            ) : (

                <ServiceTable
                    services={services}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            )}

            <ServiceModal
                open={modalOpen}
                title={
                    selectedService
                        ? "Edit Service"
                        : "Add New Service"
                }
                onClose={() => setModalOpen(false)}
                onSave={saveService}
                initialData={selectedService || {}}
                loading={saving}
            />

            <DeleteModal
                open={deleteOpen}
                title={selectedService?.title}
                onCancel={() => setDeleteOpen(false)}
                onConfirm={confirmDelete}
            />

        </div>

    );

}