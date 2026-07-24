import {
  FaLaptopCode,
  FaMobileAlt,
  FaPaintBrush,
  FaSearch,
  FaBullhorn,
  FaChartLine,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Web Development",
    desc: "Fast, secure, and scalable websites built with modern technologies.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Design",
    desc: "Beautiful layouts that work perfectly across all screen sizes.",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    desc: "Creative interfaces focused on delivering the best user experience.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Optimization",
    desc: "Improve your rankings and drive organic traffic to your website.",
  },
  {
    icon: <FaBullhorn />,
    title: "Digital Marketing",
    desc: "Reach more customers through smart marketing strategies.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Growth",
    desc: "Helping businesses scale with data-driven digital solutions.",
  },
];

const Services = () => {
  return (
    <section id="services" className="bg-white px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">What We Do</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Services designed to move your business forward.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            We help ambitious brands launch with clarity, confidence, and a polished digital presence.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;