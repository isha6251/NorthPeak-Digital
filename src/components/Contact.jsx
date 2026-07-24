import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const validate = () => {
        const newErrors = {};

        if (!form.name.trim()) newErrors.name = "Name is required";
        if (!form.email.trim()) newErrors.email = "Email is required";
        else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) newErrors.email = "Invalid email";
        if (!form.phone.trim()) newErrors.phone = "Phone number is required";
        else if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Phone must be 10 digits";
        if (!form.message.trim()) newErrors.message = "Message is required";

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validation = validate();

        if (Object.keys(validation).length > 0) {
            setErrors(validation);
            setSuccess("");
            return;
        }

        setErrors({});
        setSuccess("Message sent successfully! 🎉");
        setForm({ name: "", email: "", phone: "", message: "" });
    };

    return (
        <section id="contact" className="bg-slate-900 px-6 py-20 text-white lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-14 text-center">
                    <span className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">Contact Us</span>
                    <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Let’s create something remarkable together.</h2>
                    <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
                        Tell us about your goals and we’ll shape a custom digital experience for your audience.
                    </p>
                </div>

                <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="space-y-5">
                        {[
                            { icon: <FaEnvelope />, title: "Email", detail: "hello@northpeakdigital.com" },
                            { icon: <FaPhoneAlt />, title: "Phone", detail: "+91 98765 43210" },
                            { icon: <FaMapMarkerAlt />, title: "Address", detail: "Mumbai, India" },
                        ].map((item) => (
                            <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                                <div className="rounded-full bg-blue-500/20 p-3 text-xl text-blue-300">{item.icon}</div>
                                <div>
                                    <h3 className="font-semibold">{item.title}</h3>
                                    <p className="text-slate-300">{item.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit} className="rounded-4xl border border-white/10 bg-white p-8 text-slate-900 shadow-2xl">
                        <div className="space-y-5">
                            <div>
                                <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-200 p-4 outline-none ring-0 focus:border-blue-500" />
                                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                            </div>
                            <div>
                                <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-blue-500" />
                                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                            </div>
                            <div>
                                <input type="text" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-blue-500" />
                                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                            </div>
                            <div>
                                <textarea rows="5" placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-blue-500" />
                                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                            </div>
                            <button className="w-full rounded-full bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700">Send Message</button>
                            {success && <p className="font-medium text-emerald-600">{success}</p>}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;