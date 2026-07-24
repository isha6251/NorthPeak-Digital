import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, BrightTech",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "NorthPeak Digital completely transformed our online presence. Our website is faster, modern, and has significantly increased customer inquiries.",
  },
  {
    name: "David Miller",
    role: "Founder, StartHub",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Professional team with excellent communication. They delivered beyond our expectations and helped us grow our business online.",
  },
  {
    name: "Emily Carter",
    role: "Marketing Manager",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "The website design and SEO strategy gave us a huge boost in traffic. Highly recommended for anyone looking to grow digitally.",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-slate-50 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Testimonials</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Customers trust us to deliver polished results.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            We build long-term partnerships by creating thoughtful experiences that are easy to use and impressive to look at.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div key={index} className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">
              <div className="mb-5 flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="leading-7 text-slate-600">“{item.review}”</p>
              <div className="mt-8 flex items-center">
                <img src={item.image} alt={item.name} className="h-14 w-14 rounded-full border-2 border-blue-500 object-cover" />
                <div className="ml-4">
                  <h4 className="font-semibold text-slate-900">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;