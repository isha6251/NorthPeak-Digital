import { FaArrowRight } from "react-icons/fa";
import { FiTrendingUp, FiUsers, FiGlobe } from "react-icons/fi";

const Hero = () => {
    return (
        <section id="home" className="bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_40%),linear-gradient(135deg,#f8fbff_0%,#eef6ff_100%)] px-6 py-20 lg:px-8 lg:py-28">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                    <span className="mb-5 inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
                        Strategic digital experiences for ambitious brands
                    </span>
                    <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                        We build websites that feel premium and perform brilliantly.
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                        NorthPeak Digital creates modern landing pages, conversion-focused marketing sites, and polished digital experiences that help your business grow.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="#pricing"
                            className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-600"
                        >
                            Explore services <FaArrowRight />
                        </a>
                        <a
                            href="#contact"
                            className="rounded-full border border-slate-300 px-6 py-3.5 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
                        >
                            Book a discovery call
                        </a>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
                        <div>
                            <p className="text-2xl font-semibold text-slate-900">98%</p>
                            <p>Client satisfaction</p>
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-slate-900">24/7</p>
                            <p>Support availability</p>
                        </div>
                        <div>
                            <p className="text-2xl font-semibold text-slate-900">4.9/5</p>
                            <p>Average review score</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="rounded-4xl border border-slate-200 bg-white p-4 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)] sm:p-6">
                        <img
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80"
                            alt="Team collaborating on a modern digital project"
                            className="h-105 w-full rounded-3xl object-cover"
                        />
                    </div>

                    <div className="absolute -left-4 top-8 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:flex sm:items-center sm:gap-3">
                        <div className="rounded-full bg-blue-100 p-3 text-blue-600">
                            <FiTrendingUp className="text-xl" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-900">250% growth</p>
                            <p className="text-sm text-slate-500">in qualified leads</p>
                        </div>
                    </div>

                    <div className="absolute -right-3 bottom-10 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:flex sm:items-center sm:gap-3">
                        <div className="rounded-full bg-emerald-100 p-3 text-emerald-600">
                            <FiUsers className="text-xl" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-900">500+ clients</p>
                            <p className="text-sm text-slate-500">served globally</p>
                        </div>
                    </div>

                    <div className="absolute left-10 -bottom-5 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lg lg:flex lg:items-center lg:gap-3">
                        <div className="rounded-full bg-cyan-100 p-3 text-cyan-600">
                            <FiGlobe className="text-xl" />
                        </div>
                        <div>
                            <p className="font-semibold text-slate-900">40+ markets</p>
                            <p className="text-sm text-slate-500">across 6 continents</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;