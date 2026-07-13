import connectDB from "@/lib/db";
import Project from "@/models/project";
import ProjectForm from "@/components/admin/ProjectForm";
import { notFound } from "next/navigation";

export default async function EditProjectPage({ params }) {
  const { id } = await params;

  await connectDB();
  const project = await Project.findById(id).lean();

  if (!project) notFound();

  const initialData = {
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    fullDescription: project.fullDescription,
    tags: project.tags.join(", "),
    liveUrl: project.liveUrl,
    sourceUrl: project.sourceUrl,
    coverImage: project.coverImage,
    featured: project.featured,
  };

  return <ProjectForm initialData={initialData} projectId={id} />;
}
