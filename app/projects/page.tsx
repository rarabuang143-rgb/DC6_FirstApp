
// export const metadata = {
//   title: "About | Rara Reserva",
//   description: "Learn more about Rara Reserva",
// };

// const projects = [
//   {
//     id: 1,
//     name: "LOANS",
//     description: "An online shopping website built with React and Node.js",
//   },
//   {
//     id: 2,
//     name: "Online Booking System",
//     description: "A personal booking system website built with Next.js and Tailwind CSS",
//   },
//   {
//     id: 3,
//     name: "BLOG WEBSITE",
//     description: "A blog website built with Gatsby and GraphQL",
//   },
// ];

// export default function AboutPage() {
//   return (
//     <main className="mx-auto max-w-5xl px-6 py-16">
//       {/* About Section */}
//       <h1 className="text-4xl font-bold tracking-tight text-slate-950">
//         Projects
//       </h1>

//       <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
//         My name is Rara Reserva. I am a third-year BSIT student who enjoys
//         learning programming and developing websites.
//       </p>

//       <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
//         I want to keep improving my technical skills and build projects that
//         solve practical problems.
//       </p>

//       {/* Projects Section */}
//       <section className="mt-16">
//         <h2 className="text-3xl font-bold text-slate-950">
//           My Projects
//         </h2>

//         <div className="mt-8 grid gap-6 md:grid-cols-2">
//           {projects.map((project) => (
//             <div
//               key={project.id}
//               className="rounded-xl border border-slate-200 p-6 shadow-sm"
//             >
//               <h3 className="text-xl font-semibold text-slate-950">
//                 {project.name}
//               </h3>

//               <p className="mt-3 leading-7 text-slate-600">
//                 {project.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }


import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = {
  title: "Projects | My Site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ul className="mt-4 space-y-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="underline">
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}