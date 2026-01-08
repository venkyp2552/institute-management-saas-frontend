import Link from "next/link"
import { School, Heart } from "lucide-react"

export function Footer() {
    const footerLinks = {
        product: [
            { name: 'Features', href: '/features' },
            { name: 'Pricing', href: '/pricing' },
            { name: 'Roadmap', href: '/roadmap' },
            { name: 'Security', href: '/security' },
        ],
        company: [
            { name: 'About Us', href: '/about' },
            { name: 'Careers', href: '/careers' },
            { name: 'Contact', href: '/contact' },
            { name: 'Blog', href: '/blog' },
        ],
        legal: [
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Cookie Policy', href: '/cookies' },
        ],
    }

    return (
        <footer className="border-t border-border bg-muted/30 relative overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 bg-grid opacity-20" />
            
            <div className="container mx-auto py-12 px-4 relative z-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                                <School className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="text-lg font-bold font-heading gradient-text">Institute SaaS</h3>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                            Empowering educational institutions with modern digital tools for better management and enhanced learning experiences.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold mb-4">Product</h4>
                        <ul className="space-y-3 text-sm">
                            {footerLinks.product.map((link) => (
                                <li key={link.name}>
                                    <Link 
                                        href={link.href} 
                                        className="text-muted-foreground hover:text-primary transition-colors duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold mb-4">Company</h4>
                        <ul className="space-y-3 text-sm">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link 
                                        href={link.href} 
                                        className="text-muted-foreground hover:text-primary transition-colors duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold mb-4">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <Link 
                                        href={link.href} 
                                        className="text-muted-foreground hover:text-primary transition-colors duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
                    <p className="flex items-center justify-center gap-1">
                        © {new Date().getFullYear()} Institute SaaS. Made with 
                        <Heart className="h-4 w-4 text-destructive inline icon-pulse" /> 
                        for educational excellence.
                    </p>
                </div>
            </div>
        </footer>
    )
}
