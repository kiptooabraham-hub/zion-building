import { useEffect, useState } from "react";

import ProjectTable from "../components/ProjectTable";
import ProjectModal from "../components/ProjectModal";
import DeleteModal from "../components/DeleteModal";

import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../services/projectService";

export default function Projects() {

    const [projects, setProjects] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        loadProjects();
    }, [search]);

    async function loadProjects() {

        try {

            const response = await getProjects(search);

            setProjects(response.data);

        } catch (error) {


            alert("Unable to load projects.");

        }

    }

    function openCreateModal() {

        setSelectedProject(null);

        setModalOpen(true);

    }

    function openEditModal(project) {

        setSelectedProject(project);

        setModalOpen(true);

    }

    function openDeleteModal(project) {

        setSelectedProject(project);

        setDeleteOpen(true);

    }

    async function saveProject(formData) {

        setLoading(true);

        try {

            if (selectedProject) {

                await updateProject(
                    selectedProject.id,
                    formData
                );

                alert("Project updated successfully.");

            } else {

                await createProject(formData);

                alert("Project created successfully.");

            }

            setModalOpen(false);

            loadProjects();

        } catch (error) {


            alert("Unable to save project.");

        } finally {

            setLoading(false);

        }

    }

    async function confirmDelete() {

        try {

            await deleteProject(selectedProject.id);

            alert("Project deleted successfully.");

            setDeleteOpen(false);

            loadProjects();

        } catch (error) {


            alert("Unable to delete project.");

        }

    }

    return (

        <div className="space-y-8">

            <div className="flex flex-col md:flex-row justify-between items-center gap-4">

                <h1 className="text-3xl font-bold">

                    Projects Management

                </h1>

                <div className="flex gap-3">

                    <input
                        type="text"
                        placeholder="Search projects..."
                        className="border rounded-lg px-4 py-2 w-72"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                    <button
                        onClick={openCreateModal}
                        className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg"
                    >
                        + Add Project
                    </button>

                </div>

            </div>

            <ProjectTable

                projects={projects}

                onEdit={openEditModal}

                onDelete={openDeleteModal}

            />

            <ProjectModal

                open={modalOpen}

                title={
                    selectedProject
                        ? "Edit Project"
                        : "Add Project"
                }

                onClose={() => setModalOpen(false)}

                onSave={saveProject}

                initialData={selectedProject || {}}

                loading={loading}

            />

            <DeleteModal

                open={deleteOpen}

                title={selectedProject?.title}

                onCancel={() => setDeleteOpen(false)}

                onConfirm={confirmDelete}

            />

        </div>

    );

}