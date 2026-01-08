import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, ChevronRight, School, Users, BarChart3, ShieldCheck, Sparkles, Calendar, Zap, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-20 page-transition">
      {/* Hero Section with Animated Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="blob blob-1 absolute w-96 h-96 -top-48 -left-48" />
          <div className="blob blob-2 absolute w-80 h-80 top-1/4 right-0" />
          <div className="blob blob-3 absolute w-72 h-72 bottom-0 left-1/3" />
        </div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid opacity-30" />
        
        {/* Content */}
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-slide-down">
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-sm font-semibold text-primary mb-8">
              <Sparkles className="h-4 w-4 animate-pulse" />
              Professional Institute Management
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
            </div>
          </div>
          
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
            Manage Your Institute <br />
            <span className="gradient-text">
              Efficiently & Digitally
            </span>
          </h1>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-slide-up stagger-2">
            One platform for Students, Batches, and Fees.
            Designed specifically for modern educational institutions.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-3">
            <Button size="lg" className="group relative overflow-hidden" asChild>
              <Link href="/auth/signup">
                <span className="relative z-10 flex items-center">
                  Start Free Trial
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="glass-button group" asChild>
              <Link href="#demo">
                <span className="flex items-center">
                  Watch Demo
                  <Zap className="ml-2 h-5 w-5 group-hover:animate-bounce" />
                </span>
              </Link>
            </Button>
          </div>

          {/* Floating Dashboard Preview */}
          <div className="mt-20 relative animate-slide-up stagger-4">
            <div className="glass-card p-4 md:p-8 max-w-4xl mx-auto hover-lift">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Students', value: '247', icon: Users, color: 'from-blue-500 to-blue-600' },
                    { label: 'Batches', value: '12', icon: BarChart3, color: 'from-emerald-500 to-emerald-600' },
                    { label: 'Attendance', value: '94%', icon: Calendar, color: 'from-purple-500 to-purple-600' },
                    { label: 'Active', value: '3', icon: Sparkles, color: 'from-orange-500 to-orange-600' },
                  ].map((stat, i) => (
                    <div key={i} className="glass p-4 rounded-lg text-center animate-scale-in" style={{ animationDelay: `${0.5 + i * 0.1}s` }}>
                      <div className={`w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <stat.icon className="h-5 w-5 text-white" />
                      </div>
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-xs text-slate-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 glass-card p-3 animate-float hidden md:block">
              <CheckCircle2 className="h-6 w-6 text-green-500" />
            </div>
            <div className="absolute -bottom-4 -left-4 glass-card p-3 animate-float hidden md:block" style={{ animationDelay: '1s' }}>
              <Sparkles className="h-6 w-6 text-yellow-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8 animate-slide-up">
            Trusted by 50+ Educational Institutions
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i} 
                className="flex items-center gap-2 text-lg font-semibold text-muted-foreground hover:text-primary transition-colors duration-300 animate-slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <School className="h-6 w-6 icon-bounce" style={{ animationDelay: `${i * 0.2}s` }} /> 
                Excellence Academy {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="font-heading text-4xl font-bold mb-4">
              Why Educational Leaders <span className="gradient-text">Choose Us</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to run your educational institution smoothly, professionally, and efficiently.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Calendar, title: 'Attendance', desc: 'Digital attendance tracking with automated reports and intelligent analytics.', color: 'from-blue-500 to-blue-600', delay: '0.1s' },
              { icon: Users, title: 'Easy Management', desc: 'Effortlessly organize students into batches and manage all administrative tasks.', color: 'from-emerald-500 to-emerald-600', delay: '0.2s' },
              { icon: ShieldCheck, title: 'Secure Data', desc: 'Enterprise-grade security with complete data isolation between institutions.', color: 'from-purple-500 to-purple-600', delay: '0.3s' },
            ].map((feature, i) => (
              <Card 
                key={i} 
                className="glass-card group cursor-pointer animate-slide-up"
                style={{ animationDelay: feature.delay }}
              >
                <CardHeader>
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="relative glass-card p-8 md:p-16 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
            
            {/* Animated Circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 animate-slide-up">
                Ready to Transform Your Institute?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 animate-slide-up stagger-1">
                Join thousands of educators who are saving time, improving efficiency, and focusing on what matters most—quality education.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-2">
                <Button size="lg" className="group" asChild>
                  <Link href="/auth/signup">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="glass-button" asChild>
                  <Link href="/features">
                    Learn More
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
