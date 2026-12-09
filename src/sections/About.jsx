import { FaCheckCircle } from "react-icons/fa";
import siteConfig from "../config/site.config";
import Picture from "../components/Picture";

export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="scroll-mt-24 py-24 text-gray-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="md:text-left md:before:mx-0 md:before:inset-x-0">{about.title}</h2>
          <div className="mt-10 space-y-4">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-gray-700 text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          {about.credentials?.length > 0 && (
            <ul className="mt-8 space-y-3 text-left inline-block">
              {about.credentials.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <FaCheckCircle aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {about.image && (
          <figure className="md:w-1/2 flex justify-center">
            <div className="media relative rounded-2xl overflow-hidden border border-gray-200 shadow-xl max-w-md">
              <Picture
                src={about.image}
                alt={about.imageAlt}
                sizes="(min-width: 768px) 448px, 100vw"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
              {about.imageCaption && (
                <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-white/70 backdrop-blur-sm text-sm text-gray-800">
                  {about.imageCaption}
                </figcaption>
              )}
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
