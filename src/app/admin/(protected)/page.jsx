import connectDB from "@/lib/db";
import Project from "@/models/project";
import BlogPost from "@/models/blogPost";
import Message from "@/models/message";
import DeviceManager from "@/components/admin/DeviceManager";

export default async function AdminOverview() {
  await connectDB();
  const [projectCount, blogCount, messageCount, unreadCount] =
    await Promise.all([
      Project.countDocuments(),
      BlogPost.countDocuments(),
      Message.countDocuments(),
      Message.countDocuments({ read: false }),
    ]);

  const stats = [
    { label: "Projects", value: projectCount },
    { label: "Blog Posts", value: blogCount },
    { label: "Messages", value: messageCount },
    { label: "Unread", value: unreadCount },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Overview</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-6 rounded-2xl bg-surface border border-border"
          >
            <div className="text-3xl font-bold text-accent mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-text-secondary">{stat.label}</div>
          </div>
        ))}
      </div>

      <DeviceManager />
    </div>
  );
}
