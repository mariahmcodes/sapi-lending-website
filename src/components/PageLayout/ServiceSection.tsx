import { motion } from "framer-motion";

export type ServiceSectionProps = {
  title: string;
  description: string;
  image: string;
  benefits: { icon: React.ElementType; text: string }[];
  reverse?: boolean;
};

export default function ServiceSection({
  title,
  description,
  image,
  benefits,
  reverse,
}: ServiceSectionProps) {
  const headingId = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <section
      className="py-20 md:py-28 bg-white dark:bg-neutral-900"
      aria-labelledby={headingId}
    >
      <div
        className={`container max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center`}
      >
        {/* Image */}
        <div
          className={`relative overflow-hidden rounded-2xl shadow-2xl ${
            reverse ? "md:order-2" : ""
          }`}
        >
          <div className="aspect-[4/3] relative">
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>

        {/* Content */}
        <div className={reverse ? "md:order-1" : ""}>
          <h2
            id={headingId}
            className="text-3xl md:text-4xl font-bold text-emerald-900 dark:text-white mb-6"
          >
            {title}
          </h2>

          <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed mb-8">
            {description}
          </p>

          <ul className="space-y-4">
            {benefits.map((benefit, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-800 flex items-center justify-center">
                  <benefit.icon
                    className="w-5 h-5 text-emerald-700 dark:text-emerald-200"
                    aria-hidden="true"
                  />
                </div>
                <span className="text-emerald-900 dark:text-neutral-200 font-medium pt-2">
                  {benefit.text}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
