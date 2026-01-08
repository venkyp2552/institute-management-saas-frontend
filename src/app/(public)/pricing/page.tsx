import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Zap, Building2, Sparkles, ArrowRight } from "lucide-react";

export default function PricingPage() {
  const basicFeatures = [
    "Up to 100 students",
    "5 batches maximum",
    "Basic attendance tracking",
    "Student management",
    "Announcement system",
    "Basic reports",
    "Email support"
  ];

  const proFeatures = [
    "Unlimited students",
    "Unlimited batches",
    "Advanced analytics & reports",
    "Priority support (24/7)",
    "Academic content management",
    "Custom branding",
    "API access"
  ];

  const faqs = [
    {
      q: "Can I upgrade or downgrade my plan anytime?",
      a: "Yes, you can change your plan at any time. Changes take effect immediately, and we'll prorate any charges."
    },
    {
      q: "Is my data secure and private?",
      a: "Absolutely. We use enterprise-grade security with complete data isolation between institutions. Your data is encrypted and backed up daily."
    },
    {
      q: "Do you offer training and support?",
      a: "Yes! We provide comprehensive onboarding, training materials, and ongoing support to ensure your success with our platform."
    }
  ];

  return (
    <div className="flex flex-col gap-20 pb-20 page-transition">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Animated Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="blob blob-1 absolute w-96 h-96 -top-48 -left-48" />
          <div className="blob blob-2 absolute w-80 h-80 top-1/3 right-0" />
        </div>
        <div className="absolute inset-0 bg-grid opacity-30" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-sm font-semibold text-primary mb-8 animate-slide-down">
            <Zap className="h-4 w-4 icon-pulse" />
            Simple, Transparent Pricing
          </div>
          
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">
            Choose the Right Plan <br />
            <span className="gradient-text">for Your Institute</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up stagger-2">
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic Plan */}
          <Card className="glass-card flex flex-col hover-lift animate-slide-up stagger-1">
            <CardHeader className="text-center pb-8">
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-7 w-7 text-foreground icon-bounce" />
              </div>
              <CardTitle className="text-2xl">Basic Institute</CardTitle>
              <CardDescription>
                Perfect for small coaching centers and tutors.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-8">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold mb-2">Free</div>
                <div className="text-sm text-muted-foreground">Forever free • No credit card</div>
              </div>
              <ul className="space-y-4">
                {basicFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center text-muted-foreground">
                    <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full glass-button" asChild>
                <Link href="/auth/signup?plan=basic">Get Started Free</Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Pro Plan */}
          <Card className="glass-card flex flex-col relative overflow-hidden hover-lift animate-slide-up stagger-2 border-primary/30">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-xs font-semibold px-4 py-2 rounded-bl-xl flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Most Popular
            </div>
            <CardHeader className="text-center pb-8">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Zap className="h-7 w-7 text-white icon-pulse" />
              </div>
              <CardTitle className="text-2xl gradient-text">Pro Institute</CardTitle>
              <CardDescription>
                For growing schools, academies, and large coaching centers.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-8">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold gradient-text mb-2">$29</div>
                <div className="text-sm text-muted-foreground">per month • Billed monthly</div>
              </div>
              <ul className="space-y-4">
                {proFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center text-muted-foreground">
                    <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                    {index < 2 ? <strong className="text-foreground">{feature}</strong> : feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full group" asChild>
                <Link href="/auth/signup?plan=pro">
                  Start Pro Trial
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-center mb-12 animate-slide-up">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="glass-card p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-semibold mb-2">
                  {faq.q}
                </h3>
                <p className="text-muted-foreground">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
