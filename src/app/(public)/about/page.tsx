import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { School, Users, Target, Award, Heart, Zap, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: School,
      title: "Education First",
      description: "We believe in the transformative power of education and are committed to supporting institutions that shape future leaders.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "Every feature we build is designed with the educational community in mind—students, teachers, and administrators.",
      color: "from-emerald-500 to-emerald-600"
    },
    {
      icon: Target,
      title: "Precision & Reliability",
      description: "Educational data is critical. We ensure accuracy, reliability, and security in every aspect of our platform.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Award,
      title: "Excellence Driven",
      description: "We strive for excellence in everything we do, from code quality to customer support and user experience.",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Co-Founder",
      description: "Former educator with 15+ years in educational technology and institutional management."
    },
    {
      name: "Michael Chen",
      role: "CTO & Co-Founder", 
      description: "Software architect specializing in scalable SaaS platforms and educational systems."
    },
    {
      name: "Dr. Priya Patel",
      role: "Head of Product",
      description: "Educational consultant with deep expertise in institutional workflows and student management."
    }
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Animated Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="blob blob-1 absolute w-96 h-96 -top-48 -right-48" />
          <div className="blob blob-2 absolute w-80 h-80 bottom-0 left-0" />
        </div>
        <div className="absolute inset-0 bg-grid opacity-30" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-sm font-semibold text-primary mb-8 animate-slide-down">
            <Sparkles className="h-4 w-4 icon-pulse" />
            Our Story
          </div>
          
          <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6 animate-slide-up">
            About <span className="gradient-text">Institute SaaS</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up stagger-2">
            We&apos;re on a mission to empower educational institutions with modern, 
            intuitive technology that enhances learning experiences and streamlines administrative workflows.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h2 className="font-heading text-3xl font-bold mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              To democratize access to professional-grade educational management tools, 
              enabling institutions of all sizes to focus on what matters most—providing 
              quality education and nurturing student growth.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We believe that every educational institution, from small coaching centers 
              to large academies, deserves access to the same powerful tools that help 
              them operate efficiently and serve their students better.
            </p>
          </div>
          <div className="relative animate-slide-up stagger-2">
            <div className="glass-card p-8 hover-lift">
              <div className="w-14 h-14 bg-gradient-to-br from-secondary to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Heart className="h-7 w-7 text-white icon-pulse" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Built with Educators in Mind</h3>
              <p className="text-muted-foreground">
                Every feature is designed based on real feedback from educators, 
                administrators, and students to ensure practical, meaningful solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-muted/50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="font-heading text-3xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and every decision we make.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index} 
                className="glass-card text-center group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <value.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A passionate group of educators, technologists, and innovators dedicated to transforming education.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <Card 
              key={index} 
              className="glass-card text-center group hover-lift animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-20 h-20 glass rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <Users className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle>{member.name}</CardTitle>
                <p className="text-primary font-medium">{member.role}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="relative glass-card p-8 md:p-16 overflow-hidden animate-slide-up">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
            
            {/* Animated Circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <div className="w-14 h-14 bg-gradient-to-br from-secondary to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Zap className="h-7 w-7 text-white icon-pulse" />
              </div>
              <h2 className="font-heading text-3xl font-bold mb-6">
                Ready to Transform Your Institution?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Join thousands of educational institutions that trust Institute SaaS 
                to manage their operations efficiently and professionally.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group" asChild>
                  <Link href="/auth/signup">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="glass-button" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
