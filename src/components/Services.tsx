
import { Zap, Home, Building2, Calculator } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Zap,
      title: "Energy Comparison",
      description: "Compare gas and electricity prices from all major UK suppliers in one place.",
      color: "text-green-600",
      bgColor: "bg-green-50",
      hoverColor: "group-hover:text-green-700"
    },
    {
      icon: Home,
      title: "Domestic Energy",
      description: "Find the best deals for your home with our residential energy comparison.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      hoverColor: "group-hover:text-blue-700"
    },
    {
      icon: Building2,
      title: "Business Energy",
      description: "Specialized business energy solutions to reduce your company's costs.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      hoverColor: "group-hover:text-purple-700"
    },
    {
      icon: Calculator,
      title: "Bill Calculator",
      description: "Calculate potential savings and see how much you could save by switching.",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      hoverColor: "group-hover:text-orange-700"
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 animate-pulse delay-500">
          <Zap className="h-12 w-12 text-green-600/10" />
        </div>
        <div className="absolute bottom-20 left-10 animate-bounce delay-700">
          <Calculator className="h-8 w-8 text-orange-600/10" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-in">
            How We Help You Save
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in delay-200">
            Our comprehensive energy comparison service makes it easy to find better deals 
            and switch suppliers without any hassle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group p-6 rounded-xl border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-2 hover:scale-105 cursor-pointer animate-fade-in`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`w-12 h-12 rounded-lg ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}>
                <service.icon className={`h-6 w-6 ${service.color} ${service.hoverColor} transition-colors duration-300`} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-green-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
