import ProjectsPageContent from "@/components/sections/ProjectsPageContent";
import connectDB from "@/lib/db";
import Project from "@/models/project";

export const metadata = {
  title: "Projects | Md Sakib Hossen",
  description:
    "Browse all projects — e-commerce sites, landing pages, tools, and more.",
};

export default async function ProjectsPage() {
  await connectDB();
  const projects = await Project.find().sort({ createdAt: -1 }).lean();

  const formatted = projects.map((project) => ({
    _id: project._id.toString(),
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    tags: project.tags,
    coverImage: project.coverImage,
  }));

  return <ProjectsPageContent projects={formatted} />;
}
