import Hero from "@/components/hero";
import ProjectCard from "@/components/projectCard";
import ThemeToggle from "@/components/themeToggle";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="text-center py-20">
        <Hero />
      </section>

      {/* Konten Lain */}
      <section>
        {/* Tambahkan section lain di sini */}
        <ProjectCard
          title="My Awesome Project"
          description="This is a project built with Next.js"
          link="/projects/1" // <- Ini yang wajib
          tags={["Next.js", "React"]}
        />
        <ThemeToggle />
      </section>
    </main>
  );
}
