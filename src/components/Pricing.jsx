import { FaCheck, FaCrown } from "react-icons/fa";

const plans = [
  {
    name: "Starter",
    price: "$199",
    duration: "/project",
    features: ["1 Landing Page", "Responsive Design", "Basic SEO", "Email Support"],
    popular: false,
  },
  {
    name: "Professional",
    price: "$499",
    duration: "/project",
    features: ["Up to 5 Pages", "Responsive Design", "Advanced SEO", "Performance Optimization", "Priority Support"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$999",
    duration: "/project",
    features: ["Unlimited Pages", "Custom Features", "Advanced SEO", "Analytics Dashboard", "Dedicated Support", "Maintenance"],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="bg-linear-to-b from-slate-50 to-white px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Pricing</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Choose the package that fits your next stage.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Flexible options for startups, growing businesses, and teams that need a premium online presence.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-[1.75rem] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
                plan.popular ? "scale-105 bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-900"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-900">
                  <FaCrown /> Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <div className="mt-6">
                <span className="text-4xl font-bold sm:text-5xl">{plan.price}</span>
                <span className="ml-2 text-sm opacity-80">{plan.duration}</span>
              </div>

              <ul className="mt-8 space-y-4 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <FaCheck className={plan.popular ? "text-emerald-300" : "text-blue-600"} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`mt-10 w-full rounded-full py-3 font-semibold transition ${plan.popular ? "bg-white text-slate-900 hover:bg-slate-100" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;