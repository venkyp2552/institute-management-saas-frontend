import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  BarChart3, 
  Bell, 
  Shield, 
  Smartphone,
  Clock,
  FileText,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function FeaturesPage() {
  return (
    <div className="flex flex-col gap-20 pb-20 page-transition">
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
            Comprehensive Features
          </div>
          
          <h1 className="font-heading text-5xl md:text-6xl font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-tight animate-slide-up">
            Everything Your Institute <br />
            <span className="gradient-text">
              Needs to Succeed
            </span>
          </h1>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed animate-slide-up stagger-2">
            From student management to advanced analytics, discover how our platform transforms educational administration.
          </p>
        </div>
      </section>

      {/* Academic Management Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="font-heading text-4xl font-bold mb-4">
            Academic Management
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Streamline your academic operations with intuitive batch creation and student organization tools.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <Card className="glass-card group animate-slide-up stagger-1">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <CardTitle>Batch Creation & Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Create and organize classes effortlessly. Assign students, set schedules, and manage academic groups with our intuitive interface.
                </CardDescription>
                <ul className="mt-4 space-y-2">
                  {['Unlimited batch creation', 'Flexible student assignment', 'Academic year management'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card group animate-slide-up stagger-2">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <CardTitle>Smart Attendance Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  Digital attendance with automated reports and intelligent analytics. Mark attendance in seconds and get comprehensive insights.
                </CardDescription>
                <ul className="mt-4 space-y-2">
                  {['One-click attendance marking', 'Automated attendance reports', 'Parent notifications'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Academic Management Visual */}
          <div className="relative animate-slide-up stagger-3">
            <div className="glass-card p-8 overflow-hidden hover-lift">
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Batch Management</h3>
                  <div className="text-sm text-muted-foreground">Class 10 - Science</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-4 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Students</p>
                        <p className="text-2xl font-bold">32</p>
                      </div>
                      <Users className="h-8 w-8 text-primary icon-bounce" />
                    </div>
                  </div>
                  <div className="glass p-4 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Attendance</p>
                        <p className="text-2xl font-bold">94%</p>
                      </div>
                      <Calendar className="h-8 w-8 text-secondary icon-bounce" style={{ animationDelay: '0.5s' }} />
                    </div>
                  </div>
                </div>

                <div className="glass p-4 rounded-xl">
                  <h4 className="font-semibold mb-3">Recent Activity</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                      <span className="text-sm text-muted-foreground">Attendance marked for today</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                      <span className="text-sm text-muted-foreground">New student enrolled</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Life Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-muted/50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="font-heading text-4xl font-bold mb-4">
              Student Life & Communication
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Keep your community connected with powerful announcement and communication tools.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { icon: Bell, title: 'Smart Announcements', desc: 'Broadcast important updates to specific batches or the entire institute with targeted messaging.', color: 'from-indigo-500 to-indigo-600', delay: '0.1s' },
              { icon: Smartphone, title: 'Mobile Notifications', desc: 'Instant push notifications keep parents and students informed about important updates and events.', color: 'from-purple-500 to-purple-600', delay: '0.2s' },
              { icon: Clock, title: 'Event Scheduling', desc: 'Schedule and manage institute events, exams, and important dates with automated reminders.', color: 'from-orange-500 to-orange-600', delay: '0.3s' },
            ].map((feature, i) => (
              <Card key={i} className="glass-card group animate-slide-up" style={{ animationDelay: feature.delay }}>
                <CardHeader>
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reports & Analytics Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="font-heading text-4xl font-bold mb-4">
            Reports & Analytics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Make data-driven decisions with comprehensive reporting and visual analytics.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 items-center">
          {/* Analytics Visual */}
          <div className="relative order-2 lg:order-1 animate-slide-up">
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-10" />
              
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-white mb-6">Analytics Dashboard</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-white/60">Avg Attendance</p>
                        <p className="text-2xl font-bold text-white">92.5%</p>
                      </div>
                      <BarChart3 className="h-8 w-8 text-emerald-400 icon-float" />
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-white/60">Active Students</p>
                        <p className="text-2xl font-bold text-white">247</p>
                      </div>
                      <Users className="h-8 w-8 text-blue-400 icon-float" style={{ animationDelay: '1s' }} />
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-white/60">Monthly Trends</span>
                    <BarChart3 className="h-4 w-4 text-white/40" />
                  </div>
                  <div className="grid grid-cols-6 gap-1 h-16 items-end">
                    {[60, 80, 45, 90, 70, 85].map((height, i) => (
                      <div 
                        key={i} 
                        className="bg-gradient-to-t from-emerald-500/50 to-blue-500/50 rounded-sm animate-slide-up" 
                        style={{ height: `${height}%`, animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            {[
              { icon: BarChart3, title: 'Visual Analytics', desc: 'Interactive charts and graphs provide deep insights into attendance patterns, student performance, and institutional metrics.', color: 'from-primary to-blue-600' },
              { icon: FileText, title: 'Automated Reports', desc: 'Generate comprehensive reports automatically. Export data in multiple formats for presentations and record-keeping.', color: 'from-secondary to-emerald-600' },
              { icon: Shield, title: 'Data Security', desc: 'Enterprise-grade security ensures your institutional data remains private and protected with multi-tenant isolation.', color: 'from-indigo-500 to-indigo-600' },
            ].map((feature, i) => (
              <Card key={i} className="glass-card group animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <CardHeader>
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-16">
        <div className="relative glass-card p-8 md:p-16 overflow-hidden animate-slide-up">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
          
          {/* Animated Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Institute?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Experience all these powerful features with a free trial. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group" asChild>
                <Link href="/auth/signup">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="glass-button" asChild>
                <Link href="/pricing">
                  View Pricing
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
