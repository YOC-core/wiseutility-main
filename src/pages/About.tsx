
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { WideDialogContent } from "@/components/ui/dialog";
import ComparisonForm from "@/components/ComparisonForm";
import { ArrowRight, Users, Award, Clock, Shield, Target, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-blue-50 to-white py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 animate-pulse delay-300">
            <Users className="h-8 w-8 text-green-600/20" />
          </div>
          <div className="absolute top-40 right-20 animate-bounce delay-500">
            <Award className="h-6 w-6 text-blue-600/20" />
          </div>
          <div className="absolute bottom-40 left-20 animate-pulse delay-700">
            <Heart className="h-10 w-10 text-green-600/20" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              About <span className="text-green-600 relative inline-block">
                WiseUtility
                <Heart className="absolute -top-2 -right-8 h-6 w-6 text-red-500 animate-pulse" />
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in delay-200">
              We're dedicated to helping UK households and businesses save money on their energy bills.
              With years of experience in the energy market, we make switching suppliers simple and rewarding.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg animate-fade-in delay-300"
                >
                  Start Saving Today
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

      {/* Our Story Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 animate-pulse delay-500">
            <Clock className="h-12 w-12 text-green-600/10" />
          </div>
          <div className="absolute bottom-20 left-10 animate-bounce delay-700">
            <Target className="h-8 w-8 text-blue-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded with a simple mission: to make energy switching accessible and beneficial for everyone.
                We recognized that the energy market was complex and confusing, with many people overpaying
                for their gas and electricity.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our team of energy experts works tirelessly to compare deals from all major UK suppliers,
                ensuring our customers always get the best value for their money.
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 group cursor-pointer">
                  <Clock className="h-5 w-5 text-green-600 group-hover:animate-pulse" />
                  <span className="text-sm font-medium group-hover:text-green-600 transition-colors">10+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-2 group cursor-pointer">
                  <Users className="h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium group-hover:text-blue-600 transition-colors">50,000+ Customers</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-lg animate-fade-in delay-200">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "£2.5M+", label: "Saved for Customers", icon: Target },
                  { number: "50,000+", label: "Happy Customers", icon: Users },
                  { number: "10+", label: "Years Experience", icon: Clock },
                  { number: "100%", label: "Free Service", icon: Heart }
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center group cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mx-auto mb-2 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                      <stat.icon className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-foreground group-hover:text-green-600 transition-colors duration-300">{stat.number}</div>
                    <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 animate-pulse delay-300">
            <Shield className="h-10 w-10 text-blue-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in delay-200">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Transparency",
                description: "We believe in complete honesty about pricing, terms, and conditions. No hidden fees, no surprises.",
                color: "text-blue-600",
                bgColor: "bg-blue-50"
              },
              {
                icon: Heart,
                title: "Customer First",
                description: "Every decision we make is with our customers' best interests at heart. Your savings are our success.",
                color: "text-red-600",
                bgColor: "bg-red-50"
              },
              {
                icon: Target,
                title: "Expert Knowledge",
                description: "Our team stays up-to-date with market changes to ensure you always get the best advice.",
                color: "text-green-600",
                bgColor: "bg-green-50"
              },
              {
                icon: Users,
                title: "Personal Service",
                description: "We treat every customer as an individual, providing tailored advice for your specific needs.",
                color: "text-purple-600",
                bgColor: "bg-purple-50"
              },
              {
                icon: Award,
                title: "Quality Assurance",
                description: "We only work with reputable suppliers and maintain the highest standards of service.",
                color: "text-orange-600",
                bgColor: "bg-orange-50"
              },
              {
                icon: Clock,
                title: "Efficiency",
                description: "We respect your time and make the switching process as quick and simple as possible.",
                color: "text-cyan-600",
                bgColor: "bg-cyan-50"
              }
            ].map((value, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-105 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-lg ${value.bgColor} flex items-center justify-center mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}>
                  <value.icon className={`h-6 w-6 ${value.color} transition-all duration-300`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-green-600 transition-colors duration-300">{value.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 animate-pulse delay-300">
            <Heart className="h-8 w-8 text-red-600/20" />
          </div>
          <div className="absolute bottom-10 right-10 animate-bounce delay-500">
            <Target className="h-8 w-8 text-green-600/20" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Ready to Start Saving?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Join thousands of satisfied customers who have already saved money on their energy bills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg"
                  >
                    Compare Prices Now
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
                Contact Our Team
                <Users className="ml-2 h-5 w-5 group-hover:scale-125 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
