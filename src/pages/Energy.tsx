
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ComparisonForm from "@/components/ComparisonForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { WideDialogContent } from "@/components/ui/dialog";
import { ArrowRight, Zap, TrendingDown, Shield, Clock } from "lucide-react";

const Energy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-blue-50 to-white py-20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 animate-pulse delay-300">
            <Zap className="h-8 w-8 text-green-600/20" />
          </div>
          <div className="absolute top-40 right-20 animate-bounce delay-500">
            <Shield className="h-6 w-6 text-blue-600/20" />
          </div>
          <div className="absolute bottom-40 left-20 animate-pulse delay-700">
            <TrendingDown className="h-10 w-10 text-green-600/20" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              Energy <span className="text-green-600 relative inline-block">
                Solutions
                <Zap className="absolute -top-2 -right-8 h-6 w-6 text-yellow-500 animate-bounce" />
              </span> for Every Need
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in delay-200">
              Compare and switch to better energy deals. Save money on your gas and electricity bills with our expert comparison service.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg animate-fade-in delay-300"
                >
                  Compare Energy Prices
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </DialogTrigger>
              <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                <ComparisonForm mode="dialog" onBack={() => {}} />
              </WideDialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 animate-pulse delay-500">
            <Zap className="h-12 w-12 text-green-600/10" />
          </div>
          <div className="absolute bottom-20 left-10 animate-bounce delay-700">
            <Clock className="h-8 w-8 text-blue-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in">
              Our Energy Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in delay-200">
              We help you find the best energy deals across the UK market
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Electricity Comparison",
                description: "Compare electricity prices from all major UK suppliers to find the best deal for your home or business.",
                color: "text-green-600",
                bgColor: "bg-green-50"
              },
              {
                icon: Shield,
                title: "Gas Comparison",
                description: "Find cheaper gas tariffs and switch to a better deal. Our service is completely free and impartial.",
                color: "text-blue-600",
                bgColor: "bg-blue-50"
              },
              {
                icon: TrendingDown,
                title: "Dual Fuel Deals",
                description: "Get both gas and electricity from the same supplier and often save even more on your energy bills.",
                color: "text-green-600",
                bgColor: "bg-green-50"
              }
            ].map((service, index) => (
              <div 
                key={index}
                className="group bg-card rounded-xl p-8 border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-105 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`w-12 h-12 rounded-lg ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}>
                  <service.icon className={`h-6 w-6 ${service.color} transition-all duration-300`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-green-600 transition-colors duration-300">{service.title}</h3>
                <p className="text-muted-foreground mb-4 group-hover:text-foreground transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 animate-pulse delay-300">
            <Shield className="h-10 w-10 text-blue-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Why Choose Our Energy Service?
              </h2>
              <div className="space-y-4">
                {[
                  {
                    icon: Clock,
                    title: "Quick & Easy",
                    description: "Switch energy suppliers in just a few minutes online or over the phone."
                  },
                  {
                    icon: Shield,
                    title: "100% Free Service",
                    description: "Our comparison service is completely free with no hidden charges."
                  },
                  {
                    icon: TrendingDown,
                    title: "Guaranteed Savings",
                    description: "We only recommend switches that will save you money on your energy bills."
                  }
                ].map((benefit, index) => (
                  <div 
                    key={index}
                    className="flex items-start space-x-3 group cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <benefit.icon className="h-6 w-6 text-green-600 mt-1 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-green-600 transition-colors duration-300">{benefit.title}</h3>
                      <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg transform hover:scale-105 transition-all duration-300 hover:shadow-xl animate-fade-in delay-300">
              <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                Start Your Comparison
                <Zap className="h-6 w-6 text-yellow-500 animate-pulse" />
              </h3>
              <p className="text-muted-foreground mb-6">Get a free quote in under 2 minutes</p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 group transform hover:scale-105 transition-all duration-200">
                    Compare Now
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </DialogTrigger>
                <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                  <ComparisonForm mode="dialog" onBack={() => {}} />
                </WideDialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Energy;
