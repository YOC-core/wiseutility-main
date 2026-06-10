
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { WideDialogContent } from "@/components/ui/dialog";
import ComparisonForm from "@/components/ComparisonForm";
import { ArrowRight, Building2, TrendingDown, Shield, Users, Calculator, Zap } from "lucide-react";

const Business = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-50 via-blue-50 to-white py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 animate-pulse delay-300">
            <Building2 className="h-8 w-8 text-purple-600/20" />
          </div>
          <div className="absolute top-40 right-20 animate-bounce delay-500">
            <TrendingDown className="h-6 w-6 text-blue-600/20" />
          </div>
          <div className="absolute bottom-40 left-20 animate-pulse delay-700">
            <Zap className="h-10 w-10 text-purple-600/20" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              <span className="text-purple-600 relative inline-block">
                Business Energy
                <Building2 className="absolute -top-2 -right-8 h-6 w-6 text-blue-500 animate-bounce" />
              </span> Solutions
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in delay-200">
              Reduce your business energy costs with our expert commercial comparison service. We help businesses of all sizes find better gas and electricity deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-300">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-purple-600 hover:bg-purple-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg"
                  >
                    Get Business Quote
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </Button>
                </DialogTrigger>
                <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                  <ComparisonForm mode="dialog" onBack={() => {}} />
                </WideDialogContent>
              </Dialog>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-2 hover:shadow-md transform hover:scale-105 transition-all duration-200 group"
              >
                Call Business Team
                <Shield className="ml-2 h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 animate-pulse delay-500">
            <Calculator className="h-12 w-12 text-purple-600/10" />
          </div>
          <div className="absolute bottom-20 left-10 animate-bounce delay-700">
            <Users className="h-8 w-8 text-blue-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in">
              Business Energy Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in delay-200">
              Tailored energy solutions for businesses across all sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                title: "Small Business Energy",
                description: "Competitive rates for small and medium enterprises. Quick quotes and hassle-free switching.",
                color: "text-purple-600",
                bgColor: "bg-purple-50"
              },
              {
                icon: Users,
                title: "Large Corporate Deals",
                description: "Bespoke energy contracts for large businesses with dedicated account management.",
                color: "text-blue-600",
                bgColor: "bg-blue-50"
              },
              {
                icon: Calculator,
                title: "Multi-Site Solutions",
                description: "Manage energy across multiple locations with our portfolio management service.",
                color: "text-green-600",
                bgColor: "bg-green-50"
              },
              {
                icon: Shield,
                title: "Risk Management",
                description: "Protect your business from energy price volatility with our risk management solutions.",
                color: "text-orange-600",
                bgColor: "bg-orange-50"
              },
              {
                icon: TrendingDown,
                title: "Cost Reduction",
                description: "Our experts identify savings opportunities and negotiate the best rates for your business.",
                color: "text-red-600",
                bgColor: "bg-red-50"
              },
              {
                icon: Zap,
                title: "Renewable Energy",
                description: "Green energy solutions to reduce your carbon footprint and meet sustainability goals.",
                color: "text-emerald-600",
                bgColor: "bg-emerald-50"
              }
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-card rounded-xl p-8 border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-105 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-lg ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}>
                  <service.icon className={`h-6 w-6 ${service.color} transition-all duration-300`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-purple-600 transition-colors duration-300">{service.title}</h3>
                <p className="text-muted-foreground mb-4 group-hover:text-foreground transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 animate-pulse delay-300">
            <Shield className="h-10 w-10 text-purple-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Why Choose Our Business Service?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Users,
                    title: "Dedicated Account Manager",
                    description: "Personal service with a dedicated account manager who understands your business needs."
                  },
                  {
                    icon: Calculator,
                    title: "Expert Procurement",
                    description: "Our procurement specialists negotiate the best rates using their market expertise."
                  },
                  {
                    icon: Shield,
                    title: "Risk Management",
                    description: "Protect your business from market volatility with our comprehensive risk management."
                  },
                  {
                    icon: TrendingDown,
                    title: "Ongoing Support",
                    description: "Continuous monitoring and support throughout your contract to ensure optimal savings."
                  }
                ].map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 group cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                      <benefit.icon className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-purple-600 transition-colors duration-300">{benefit.title}</h3>
                      <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl animate-fade-in delay-300">
              <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                Get Your Business Quote
                <Building2 className="h-6 w-6 text-purple-600 animate-pulse" />
              </h3>
              <p className="text-muted-foreground mb-6">
                Speak to our business energy experts and start saving today
              </p>
              <div className="space-y-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 group transform hover:scale-105 transition-all duration-200">
                      Get Quote Now
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </DialogTrigger>
                  <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                    <ComparisonForm mode="dialog" onBack={() => {}} />
                  </WideDialogContent>
                </Dialog>
                <Button variant="outline" className="w-full py-3 group hover:border-purple-600 hover:text-purple-600 transition-all duration-300">
                  Call Business Team
                  <Shield className="ml-2 h-5 w-5 group-hover:scale-125 transition-transform" />
                </Button>
              </div>
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Free consultation • No obligation • Expert advice
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Business;
