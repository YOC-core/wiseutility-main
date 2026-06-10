
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { WideDialogContent } from "@/components/ui/dialog";
import ComparisonForm from "@/components/ComparisonForm";
import { ArrowRight, Zap, Flame, TrendingDown, Clock } from "lucide-react";

const GasElectric = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-green-50 to-white py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 animate-pulse delay-300">
            <Flame className="h-8 w-8 text-blue-600/20" />
          </div>
          <div className="absolute top-40 right-20 animate-bounce delay-500">
            <Zap className="h-6 w-6 text-green-600/20" />
          </div>
          <div className="absolute bottom-40 left-20 animate-pulse delay-700">
            <TrendingDown className="h-10 w-10 text-blue-600/20" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              <span className="text-blue-600 relative inline-block">
                Gas
                <Flame className="absolute -top-2 -right-8 h-6 w-6 text-orange-500 animate-bounce" />
              </span> & <span className="text-green-600 relative inline-block">
                Electric
                <Zap className="absolute -top-2 -right-8 h-6 w-6 text-yellow-500 animate-pulse" />
              </span> Comparison
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in delay-200">
              Compare gas and electricity prices from all major UK suppliers. Find cheaper tariffs and switch to save money on your energy bills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-300">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg"
                  >
                    Compare Gas Prices
                    <Flame className="ml-2 h-5 w-5 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
                  </Button>
                </DialogTrigger>
                <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                  <ComparisonForm mode="dialog" onBack={() => {}} />
                </WideDialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg"
                  >
                    Compare Electric Prices
                    <Zap className="ml-2 h-5 w-5 group-hover:animate-pulse transition-all duration-300" />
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

      {/* Comparison Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 animate-pulse delay-500">
            <Flame className="h-12 w-12 text-blue-600/10" />
          </div>
          <div className="absolute bottom-20 left-10 animate-bounce delay-700">
            <Zap className="h-8 w-8 text-green-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Gas Section */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-lg group animate-fade-in">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mr-3 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  <Flame className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-foreground group-hover:text-blue-600 transition-colors duration-300">Gas Comparison</h2>
              </div>
              <p className="text-muted-foreground mb-6 group-hover:text-foreground transition-colors duration-300">
                Compare gas prices from leading UK suppliers including British Gas, EDF Energy, E.ON, and more. Find the cheapest gas tariffs available in your area.
              </p>
              <div className="space-y-4 mb-6">
                {[
                  "Fixed rate gas tariffs",
                  "Variable rate options",
                  "Green gas tariffs"
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 group/item cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <TrendingDown className="h-5 w-5 text-blue-600 group-hover/item:scale-125 group-hover/item:rotate-12 transition-all duration-300" />
                    <span className="text-sm group-hover/item:text-blue-600 transition-colors duration-300">{feature}</span>
                  </div>
                ))}
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white group/btn transform hover:scale-105 transition-all duration-200">
                    Compare Gas Deals
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Button>
                </DialogTrigger>
                <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                  <ComparisonForm mode="dialog" onBack={() => {}} />
                </WideDialogContent>
              </Dialog>
            </div>

            {/* Electric Section */}
            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-lg group animate-fade-in delay-200">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mr-3 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-foreground group-hover:text-green-600 transition-colors duration-300">Electric Comparison</h2>
              </div>
              <p className="text-muted-foreground mb-6 group-hover:text-foreground transition-colors duration-300">
                Compare electricity prices and find the best electric tariffs. Switch to a cheaper supplier and start saving on your electricity bills today.
              </p>
              <div className="space-y-4 mb-6">
                {[
                  "Fixed rate electricity",
                  "Economy 7 tariffs",
                  "Renewable energy options"
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 group/item cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <TrendingDown className="h-5 w-5 text-green-600 group-hover/item:scale-125 group-hover/item:rotate-12 transition-all duration-300" />
                    <span className="text-sm group-hover/item:text-green-600 transition-colors duration-300">{feature}</span>
                  </div>
                ))}
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white group/btn transform hover:scale-105 transition-all duration-200">
                    Compare Electric Deals
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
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

      {/* Dual Fuel Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 animate-pulse delay-300">
            <Clock className="h-10 w-10 text-green-600/10" />
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in">
              Dual Fuel Deals
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in delay-200">
              Get both your gas and electricity from the same supplier and save even more
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "One Bill",
                description: "Manage both your gas and electricity with just one monthly bill and one point of contact.",
                color: "text-green-600",
                bgColor: "bg-green-50"
              },
              {
                icon: TrendingDown,
                title: "Extra Savings",
                description: "Dual fuel customers often get exclusive discounts and better rates than single fuel customers.",
                color: "text-blue-600",
                bgColor: "bg-blue-50"
              },
              {
                icon: ArrowRight,
                title: "Easy Switch",
                description: "We handle the entire switching process for both your gas and electricity supplies.",
                color: "text-green-600",
                bgColor: "bg-green-50"
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-105 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`w-12 h-12 rounded-lg ${benefit.bgColor} flex items-center justify-center mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}>
                  <benefit.icon className={`h-6 w-6 ${benefit.color} transition-all duration-300`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-green-600 transition-colors duration-300">{benefit.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in delay-500">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg"
                >
                  Compare Dual Fuel Deals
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

      <Footer />
    </div>
  );
};

export default GasElectric;
