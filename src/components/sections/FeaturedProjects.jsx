import Link from "next/link";
import connectDB from "@/lib/db";
import Project from "@/models/project";
import ProjectCard from "./ProjectCard";

export default async function FeaturedProjects() {
  await connectDB();
  const projects = await Project.find({ featured: true })
    .sort({ createdAt: -1 })
    .limit(6)
    .lean();

  const formatted = projects.map((project) => ({
    _id: project._id.toString(),
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    tags: project.tags,
    coverImage: project.coverImage,
  }));

  if (formatted.length === 0) return null;

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-accent text-sm font-mono tracking-[0.2em] uppercase mb-4">
              Featured Work
            </p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold">
              Selected Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-text-secondary hover:text-accent transition-colors"
          >
            View All Projects →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formatted.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
