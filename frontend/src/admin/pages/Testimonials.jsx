import { useEffect, useState } from "react";

import {
    getTestimonials,
    createTestimonial,
    updateTestimonial,
    deleteTestimonial,
} from "../services/testimonial";

import TestimonialTable from "../components/testimonials/TestimonialTable";
import TestimonialModal from "../components/testimonials/TestimonialModal";
import DeleteModal from "../components/DeleteModal";

export default function Testimonials() {
    const [testimonials, setTestimonials] = useState([]);

    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selected, setSelected] = useState(null);

    /*
    |--------------------------------------------------------------------------
    | Load testimonials
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        loadTestimonials();
    }, []);

    async function loadTestimonials() {
        setLoading(true);

        try {
            const data = await getTestimonials();

            setTestimonials(
                Array.isArray(data) ? data : []
            );
        } catch (error) {
            console.error(
                "Unable to load testimonials:",
                error
            );

            setTestimonials([]);
        } finally {
            setLoading(false);
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Create
    |--------------------------------------------------------------------------
    */

    function openCreate() {
        setSelected(null);
        setModalOpen(true);
    }

    /*
    |--------------------------------------------------------------------------
    | Edit
    |--------------------------------------------------------------------------
    */

    function openEdit(item) {
        setSelected(item);
        setModalOpen(true);
    }

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    function openDelete(item) {
        setSelected(item);
        setDeleteOpen(true);
    }

    /*
    |--------------------------------------------------------------------------
    | Save
    |--------------------------------------------------------------------------
    */

    async function saveTestimonial(formData) {
        setLoading(true);

        try {
            if (selected) {
                await updateTestimonial(
                    selected.id,
                    formData
                );
            } else {
                await createTestimonial(formData);
            }

            setModalOpen(false);
            setSelected(null);

            await loadTestimonials();
        } catch (error) {
            console.error(
                "Unable to save testimonial:",
                error
            );
        } finally {
            setLoading(false);
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    async function removeTestimonial() {
        if (!selected) return;

        setLoading(true);

        try {
            await deleteTestimonial(selected.id);

            setDeleteOpen(false);
            setSelected(null);

            await loadTestimonials();
        } catch (error) {
            console.error(
                "Unable to delete testimonial:",
                error
            );
        } finally {
            setLoading(false);
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    return (
        <div className="space-y-6">

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Testimonials
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage customer testimonials.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreate}
                    className="
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        px-5
                        py-3
                        rounded-lg
                        font-semibold
                        transition
                    "
                >
                    + New Testimonial
                </button>

            </div>

            {/* Table */}

            <TestimonialTable
                testimonials={testimonials}
                loading={loading}
                onEdit={openEdit}
                onDelete={openDelete}
            />

            {/* Create / Edit Modal */}

            <TestimonialModal
                open={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                    setSelected(null);
                }}
                onSubmit={saveTestimonial}
                initialData={selected}
                loading={loading}
            />

            {/* Delete Modal */}

            <DeleteModal
                open={deleteOpen}
                title="Delete Testimonial"
                message={
                    `Delete testimonial from "${selected?.client_name}"?`
                }
                onClose={() => {
                    setDeleteOpen(false);
                    setSelected(null);
                }}
                onConfirm={removeTestimonial}
            />

        </div>
    );
}