import { Instagram, MessageCircle, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND } from "@/lib/brand";
import { useLanguage } from "@/lib/LanguageContext";
import { translations } from "@/lib/translations";

export const TikTokIcon = ({ className = "h-4 w-4", ...props }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.3 6.3 0 0 0 1.87-4.49V8.58a8.27 8.27 0 0 0 4.84 1.55v-3.44h-.94z" />
    </svg>
);

export const Footer = () => {
    const { lang } = useLanguage();
    const t = translations[lang].footer;

    const socialLinks = [
        {
            name: "Instagram",
            href: BRAND.socials.instagram.url,
            icon: Instagram,
            label: `Instagram ${BRAND.socials.instagram.display}`,
        },
        {
            name: "TikTok",
            href: BRAND.socials.tiktok.url,
            icon: TikTokIcon,
            label: `TikTok ${BRAND.socials.tiktok.display}`,
        },
        {
            name: "WhatsApp",
            href: `https://wa.me/${BRAND.whatsappClean}`,
            icon: MessageCircle,
            label: `WhatsApp ${BRAND.whatsappNumber}`,
        },
        {
            name: "Email",
            href: `mailto:${BRAND.email}`,
            icon: Mail,
            label: `Email ${BRAND.email}`,
        },
        {
            name: "Telepon",
            href: `tel:${BRAND.phoneClean}`,
            icon: Phone,
            label: `Telepon ${BRAND.phone}`,
        },
    ];

    return (
        <footer data-testid="site-footer" className="bg-[#45130F] text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">

                {/* Main Grid: Brand + Info */}
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-5">
                            <img src={BRAND.logo} alt="LBH Gardhatara" className="h-14 w-14 object-contain" />
                            <div>
                                <div className="font-serif-display text-white text-xl font-semibold leading-tight">
                                    LBH GARDHATARA
                                </div>
                                <div className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37] font-semibold">
                                    Garuda Dharma Nusantara
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed max-w-sm mb-6">
                            {t.tagline}
                        </p>

                        {/* Social icons */}
                        <div className="flex gap-2.5">
                            {socialLinks.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        target={item.href.startsWith("http") ? "_blank" : undefined}
                                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                        aria-label={item.label}
                                        title={item.label}
                                        className="h-9 w-9 border border-white/15 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#5C130C] flex items-center justify-center transition-all rounded-lg text-slate-300"
                                    >
                                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Nav + Contact Info */}
                    <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8">

                        {/* Navigation */}
                        <div>
                            <div className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-4">
                                {t.navTitle}
                            </div>
                            <ul className="space-y-2.5">
                                {t.navLinks.map((l) => (
                                    <li key={l.label}>
                                        <Link
                                            to={l.href}
                                            className="text-sm text-slate-300 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 group"
                                        >
                                            <span className="h-px w-3 bg-[#D4AF37]/50 group-hover:w-5 transition-all duration-200" />
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact & Social Media Quick Info */}
                        <div>
                            <div className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-4">
                                {t.contactTitle || "Kontak & Media Sosial"}
                            </div>
                            <ul className="space-y-3 text-sm text-slate-300">
                                <li>
                                    <a
                                        href={`tel:${BRAND.phoneClean}`}
                                        className="hover:text-[#D4AF37] transition-colors flex items-center gap-2.5 group"
                                    >
                                        <span className="h-7 w-7 rounded border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] shrink-0">
                                            <Phone className="h-3.5 w-3.5 text-[#D4AF37]" strokeWidth={1.75} />
                                        </span>
                                        <span>{BRAND.phone}</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`https://wa.me/${BRAND.whatsappClean}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-[#D4AF37] transition-colors flex items-center gap-2.5 group"
                                    >
                                        <span className="h-7 w-7 rounded border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] shrink-0">
                                            <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" strokeWidth={1.75} />
                                        </span>
                                        <span>{BRAND.whatsappNumber}</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`mailto:${BRAND.email}`}
                                        className="hover:text-[#D4AF37] transition-colors flex items-center gap-2.5 group"
                                    >
                                        <span className="h-7 w-7 rounded border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] shrink-0">
                                            <Mail className="h-3.5 w-3.5 text-[#D4AF37]" strokeWidth={1.75} />
                                        </span>
                                        <span className="truncate">{BRAND.email}</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={BRAND.socials.instagram.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-[#D4AF37] transition-colors flex items-center gap-2.5 group"
                                    >
                                        <span className="h-7 w-7 rounded border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] shrink-0">
                                            <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" strokeWidth={1.75} />
                                        </span>
                                        <span>{BRAND.socials.instagram.display}</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={BRAND.socials.tiktok.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-[#D4AF37] transition-colors flex items-center gap-2.5 group"
                                    >
                                        <span className="h-7 w-7 rounded border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] shrink-0">
                                            <TikTokIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                                        </span>
                                        <span>{BRAND.socials.tiktok.display}</span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 md:items-center justify-center">
                    <div className="text-xs text-white">
                        © {new Date().getFullYear()} {BRAND.name}. {t.copyright}
                    </div>
                </div>
            </div>
        </footer>
    );
};
