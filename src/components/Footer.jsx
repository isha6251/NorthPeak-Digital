import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-slate-950 px-6 py-16 text-slate-300 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <h2 className="text-3xl font-bold text-white">NorthPeak</h2>
                        <p className="mt-5 leading-7 text-slate-400">
                            Helping businesses grow with elegant websites, digital marketing, and thoughtful user experiences.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-5 text-xl font-semibold text-white">Quick Links</h3>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#home" className="transition hover:text-blue-400">Home</a></li>
                            <li><a href="#services" className="transition hover:text-blue-400">Services</a></li>
                            <li><a href="#testimonials" className="transition hover:text-blue-400">Testimonials</a></li>
                            <li><a href="#pricing" className="transition hover:text-blue-400">Pricing</a></li>
                            <li><a href="#contact" className="transition hover:text-blue-400">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-5 text-xl font-semibold text-white">Services</h3>
                        <ul className="space-y-3 text-slate-400">
                            <li>Web Development</li>
                            <li>UI / UX Design</li>
                            <li>SEO Optimization</li>
                            <li>Digital Marketing</li>
                            <li>Business Consulting</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-5 text-xl font-semibold text-white">Follow Us</h3>
                        <div className="flex gap-3">
                            <a href="https://facebook.com/northpeakdigital" className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"><FaFacebookF /></a>
                            <a href="https://twitter.com/northpeakdigital" className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-sky-500"><FaTwitter /></a>
                            <a href="https://linkedin.com/company/northpeakdigital" className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-700"><FaLinkedinIn /></a>
                            <a href="https://instagram.com/northpeakdigital" className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-pink-500"><FaInstagram /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 md:flex-row">
                    <p>© {new Date().getFullYear()} NorthPeak Digital. All Rights Reserved.</p>
                    <p className="font-medium text-blue-400">Built for modern growth</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;