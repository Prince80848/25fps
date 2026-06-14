import { useState } from 'react'

const faqData = [
    { q: 'What is your typical turnaround time?', a: 'Turnaround time varies depending on project scope. Simple projects typically take 1-2 weeks, while complex productions may take 4-8 weeks. We\'ll provide a detailed timeline during our initial consultation.' },
    { q: 'Do you offer revisions?', a: 'Yes! We include unlimited revisions within the agreed scope of work. Our goal is to ensure you\'re completely satisfied with the final product. Additional rounds of revisions beyond the package may incur extra fees.' },
    { q: "What's your pricing structure?", a: 'Pricing is customized based on your project requirements. We offer flexible packages ranging from starter to premium tiers. Contact us for a free consultation and detailed quote tailored to your budget and needs.' },
    { q: 'Can you work with my existing footage?', a: 'Absolutely! We work with both new productions and existing footage. Our team can enhance, edit, and repurpose your content for various platforms and formats. Share your files and we\'ll discuss the possibilities.' },
    { q: 'Do you provide motion graphics?', a: 'Yes, our team specializes in motion graphics and animation for intros, outros, titles, and complex visual effects. We create custom animations that match your brand identity and project vision.' },
    { q: "What's included in post-production?", a: 'Post-production includes editing, color grading, sound design, audio mixing, music selection, and visual effects. Each package can be customized to include specific services. Discuss your needs with our team for a tailored solution.' },
]

// ⚠️ IMPORTANT: Replace this with your real Web3Forms API key
// Sign up free at https://web3forms.com to get your key
const WEB3FORMS_API_KEY = 'YOUR_WEB3FORMS_API_KEY_HERE'

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)
    const [formMsg, setFormMsg] = useState({ type: '', text: '' })
    const [activeFaq, setActiveFaq] = useState(null)

    const validate = () => {
        const errs = {}
        if (!form.name || form.name.length < 2) errs.name = 'Name must be at least 2 characters long'
        if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email address'
        if (form.phone && !/^[\d\s\-\+\(\)]+$/.test(form.phone)) errs.phone = 'Please enter a valid phone number'
        if (!form.message || form.message.length < 10) errs.message = 'Message must be at least 10 characters long'
        return errs
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErrors({})
        setFormMsg({ type: '', text: '' })
        const errs = validate()
        if (Object.keys(errs).length > 0) { setErrors(errs); return }

        setSubmitting(true)
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_API_KEY,
                    subject: `New Contact Form Submission — 25FPS Film Production`,
                    from_name: '25FPS Film Production Website',
                    name: form.name,
                    email: form.email,
                    phone: form.phone || 'Not provided',
                    service: form.service || 'Not specified',
                    message: form.message,
                }),
            })

            const data = await response.json()

            if (data.success) {
                setFormMsg({ type: 'success', text: '✓ Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.' })
                setForm({ name: '', email: '', phone: '', service: '', message: '' })
                setTimeout(() => setFormMsg({ type: '', text: '' }), 8000)
            } else {
                throw new Error(data.message || 'Submission failed')
            }
        } catch (err) {
            setFormMsg({ type: 'error', text: '✗ An error occurred. Please try again or contact us directly at info@25filmproduction.com' })
        } finally {
            setSubmitting(false)
        }
    }

    const inputClass = "w-full p-4 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,107,53,0.3)] rounded-xl text-white text-base outline-none transition-all duration-300 focus:border-[var(--primary-color)] focus:shadow-[0_0_15px_rgba(255,107,53,0.2)] placeholder:text-white/40"

    return (
        <>
            {/* Hero */}
            <section className="min-h-[340px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69] flex items-center justify-center text-center px-5 py-24">
                <div className="max-w-[700px] animate-[fadeInUp_0.8s_ease-out]">
                    <h1 className="text-[3.2rem] font-bold tracking-[1.5px] bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent mb-4 max-md:text-[2.2rem] max-sm:text-[1.6rem]">Get In Touch</h1>
                    <p className="text-[1.25rem] text-white/80 max-w-[520px] mx-auto max-md:text-base">Let's create something amazing together. We're here to listen and collaborate.</p>
                </div>
            </section>

            {/* Contact Form + Info */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] max-md:px-[30px] max-sm:px-5 max-md:py-16">
                <div className="max-w-[1200px] mx-auto">
                    <div className="grid grid-cols-[1.2fr_1fr] gap-16 max-lg:grid-cols-1 max-lg:gap-12">
                        {/* Form */}
                        <div className="bg-[rgba(20,25,45,0.8)] border border-[rgba(255,107,53,0.2)] rounded-2xl p-10 max-sm:p-6">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-white mb-2">Send us a Message</h2>
                                <p className="text-white/60">Fill out the form and we'll get back to you within 24 hours</p>
                            </div>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                {/* Honeypot field for spam protection */}
                                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                                <div>
                                    <input type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} />
                                    {errors.name && <span className="text-red-400 text-sm mt-1 block">{errors.name}</span>}
                                </div>
                                <div>
                                    <input type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass} />
                                    {errors.email && <span className="text-red-400 text-sm mt-1 block">{errors.email}</span>}
                                </div>
                                <div>
                                    <input type="tel" placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                                    {errors.phone && <span className="text-red-400 text-sm mt-1 block">{errors.phone}</span>}
                                </div>
                                <div>
                                    <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className={inputClass}>
                                        <option value="">Select a Service</option>
                                        <option value="Film Production">Film Production</option>
                                        <option value="Documentary Films">Documentary Films</option>
                                        <option value="AI Advertisement & Brand Films">AI Advertisement & Brand Films</option>
                                        <option value="Music Videos">Music Videos</option>
                                        <option value="Cinematography & Direction">Cinematography & Direction</option>
                                        <option value="Video Editing & Post-Production">Video Editing & Post-Production</option>
                                        <option value="Podcast Production">Podcast Production</option>
                                        <option value="Digital & Social Media Content">Digital & Social Media Video Content</option>
                                        <option value="Vertical Series">Vertical Series</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <textarea placeholder="Tell us about your project..." rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-y`}></textarea>
                                    {errors.message && <span className="text-red-400 text-sm mt-1 block">{errors.message}</span>}
                                </div>
                                <button type="submit" disabled={submitting} className="py-4 px-8 bg-gradient-to-br from-[var(--primary-color)] to-[#ff8c42] text-white font-bold rounded-full text-lg border-none cursor-pointer transition-all duration-300 flex items-center justify-center gap-3 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,107,53,0.4)] disabled:opacity-60 disabled:cursor-not-allowed">
                                    <span>{submitting ? <><i className="fas fa-spinner fa-spin"></i> Sending...</> : 'Send Message'}</span>
                                    {!submitting && <i className="fas fa-paper-plane"></i>}
                                </button>
                                {formMsg.text && (
                                    <div className={`mt-4 p-4 rounded-xl text-center font-semibold ${formMsg.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                                        {formMsg.text}
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* Info Cards */}
                        <div>
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-white mb-2">Contact Information</h2>
                                <p className="text-white/60">Multiple ways to reach us</p>
                            </div>
                            <div className="flex flex-col gap-6">
                                {[
                                    { icon: 'fas fa-envelope', label: 'Email', text: <a href="mailto:info@25filmproduction.com" className="text-white/80 no-underline hover:text-[var(--primary-color)] transition-colors">25fpsfilmproduction@gmail.com</a>, desc: "We'll respond within 24 hours" },
                                    { icon: 'fas fa-phone', label: 'Phone', text: <a href="tel:+91-XXXXXXXXXX" className="text-white/80 no-underline hover:text-[var(--primary-color)] transition-colors">+918102028706</a>, desc: 'Mon - Fri, 9 AM - 6 PM IST' },
                                    { icon: 'fas fa-map-marker-alt', label: 'Location', text: 'Bhopal , India', desc: 'Based in India' },
                                    {
                                        icon: 'fas fa-share-alt', label: 'Follow Us',
                                        social: true,
                                    },
                                ].map((c, i) => (
                                    <div key={i} className="bg-[rgba(20,25,45,0.8)] border border-[rgba(255,107,53,0.2)] rounded-2xl p-6 flex items-start gap-5 transition-all duration-400 hover:border-[rgba(255,107,53,0.5)] hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,107,53,0.1)]">
                                        <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-xl flex items-center justify-center text-white text-lg flex-shrink-0">
                                            <i className={c.icon}></i>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-bold text-lg mb-1">{c.label}</h3>
                                            {c.social ? (
                                                <div className="flex gap-3 mt-2">
                                                    {[
                                                        { icon: 'fab fa-facebook-f', title: 'Facebook' },
                                                        { icon: 'fab fa-instagram', title: 'Instagram' },
                                                        { icon: 'fab fa-twitter', title: 'Twitter' },
                                                        { icon: 'fab fa-youtube', title: 'YouTube' },
                                                    ].map(s => (
                                                        <a key={s.title} href="#" title={s.title} className="w-10 h-10 flex items-center justify-center bg-[rgba(255,107,53,0.1)] border border-[rgba(255,107,53,0.3)] rounded-full text-[var(--primary-color)] text-sm transition-all duration-300 hover:bg-[var(--primary-color)] hover:text-white hover:-translate-y-1">
                                                            <i className={s.icon}></i>
                                                        </a>
                                                    ))}
                                                </div>
                                            ) : (
                                                <>
                                                    <p className="text-white/80">{c.text}</p>
                                                    <p className="text-white/50 text-sm mt-1">{c.desc}</p>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#15142b] to-[#0a0e27] max-md:px-[30px] max-sm:px-5 max-md:py-16">
                <div className="max-w-[900px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-[3rem] font-bold mb-3 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2rem]">Frequently Asked Questions</h2>
                        <p className="text-white/70 text-lg max-md:text-base">Find answers to common questions</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        {faqData.map((item, i) => (
                            <div key={i} className="bg-[rgba(20,25,45,0.8)] border border-[rgba(255,107,53,0.2)] rounded-2xl overflow-hidden transition-all duration-400 hover:border-[rgba(255,107,53,0.4)]">
                                <div
                                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                    className="flex justify-between items-center p-6 cursor-pointer"
                                >
                                    <h3 className="text-white font-bold text-lg pr-4 max-sm:text-base">{item.q}</h3>
                                    <span className="text-[var(--primary-color)] text-xl transition-transform duration-300" style={{ transform: activeFaq === i ? 'rotate(45deg)' : 'rotate(0)' }}>
                                        <i className="fas fa-plus"></i>
                                    </span>
                                </div>
                                <div className={`overflow-hidden transition-all duration-400 ${activeFaq === i ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <p className="px-6 pb-6 text-white/70 leading-relaxed">{item.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
