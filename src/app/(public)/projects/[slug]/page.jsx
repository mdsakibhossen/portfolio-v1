import { notFound } from "next/navigation";
import connectDB from "@/lib/db";
import Project from "@/models/project";
import ProjectDetailContent from "@/components/sections/ProjectDetailContent";
import { getSiteSettings } from "@/lib/getSiteSettings";

export async function generateStaticParams() {
  await connectDB();
  const projects = await Project.find().select("slug").lean();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  await connectDB();
  const project = await Project.findOne({ slug }).lean();

  if (!project) return {};

  const settings = await getSiteSettings();

  return {
    title: `${project.title} | ${settings.siteName}`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      images: [project.coverImage || settings.ogImage].filter(Boolean),
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  await connectDB();
  const project = await Project.findOne({ slug }).lean();

  if (!project) notFound();

  const formatted = {
    _id: project._id.toString(),
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    fullDescription: project.fullDescription,
    tags: project.tags,
    liveUrl: project.liveUrl,
    sourceUrl: project.sourceUrl,
    coverImage: project.coverImage,
  };

  return <ProjectDetailContent project={formatted} />;
}
