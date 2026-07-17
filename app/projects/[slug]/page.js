"use client";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug } from "../projectData";
import Tag from "@/app/components/Tag/Tag";

export default function ProjectDetail() {
  const { slug } = useParams();
  const router = useRouter();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link href="/projects" className="text-blue-500 hover:underline text-lg">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-8 text-lg text-dark dark:text-white hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          ← Back
        </button>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">{project.title}</h1>

        <div className="flex flex-wrap gap-2 my-8">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <p className="text-lg text-dark dark:text-white mb-12 leading-relaxed">
          {project.longDescription}
        </p>

        {project.challenge && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-3 dark:text-white">The Challenge</h2>
            <p className="text-dark dark:text-white leading-relaxed text-lg">{project.challenge}</p>
          </div>
        )}

        {project.solution && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-3 dark:text-white">The Solution</h2>
            <p className="text-dark dark:text-white leading-relaxed text-lg">{project.solution}</p>
          </div>
        )}

        {project.images && project.images.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-6 dark:text-white">Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.images.map((src, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-video flex items-center justify-center text-gray-400"
                >
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="hidden items-center justify-center w-full h-full text-gray-400">
                    <span>Image {i + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
