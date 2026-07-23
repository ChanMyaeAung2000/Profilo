import ReliefRecovery from "../components/About/skill";
import CertificateSlider from "../components/CertificateSlider/CertificateSlider";
import Experience from "../components/Experience/Experience";
import ExperienceChart from "../components/Experience/ExperienceChart";
import SkillsChart from "../components/SkillsChart/SkillsChart";

export default function About() {
  return (
    <div className="md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto px-4 py-20  lg:py-12 lg:mt-10 ">
      <h1 className="text-4xl font-bold tracking-tight mb-6 dark:text-white">About Me</h1>
      <div className="space-y-4 leading-relaxed max-w-2xl text-dark dark:text-white">
        <p>
          I&apos;m a web developer with a passion for building clean, performant,
          and user-friendly applications. I enjoy working with modern
          technologies like Next.js, React, and Tailwind CSS.
        </p>
        <p>
          When I&apos;m not coding, you&apos;ll find me exploring new tech,
          contributing to open source, or writing about what I&apos;ve learned.
        </p>
        <p>
          I believe in writing code that is not only functional but also
          maintainable and delightful to work with.
        </p>
      </div>
      <div className="mt-20 overflow-hidden">
        <h2 className="text-3xl font-bold tracking-tight mb-8 dark:text-white">Certificates</h2>
        <CertificateSlider />
      </div>
      <div className="mt-20 overflow-hidden">
        <h2 className="text-3xl font-bold tracking-tight mb-8 dark:text-white">Experience</h2>
        <Experience />
        <div className="mt-12 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="w-full ">
            <h3 className="text-xl font-semibold mb-6 text-center dark:text-white">Experience Timeline</h3>
            <ExperienceChart />
          </div>
          <div className="w-full lg:w-1/2">
            <h3 className="text-xl font-semibold mb-6 text-center dark:text-white">Skills</h3>
            <SkillsChart />
          </div>
        </div>
      </div>
      {/* <div className="mt-20">
        <ReliefRecovery />
      </div> */}
    </div>
  );
}
