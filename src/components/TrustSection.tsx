
import { Star, Users, Award, TrendingUp } from "lucide-react";

const TrustSection = () => {
  const stats = [
    {
      icon: Users,
      number: "50,000+",
      label: "Happy Customers",
      color: "text-green-600"
    },
    {
      icon: TrendingUp,
      number: "£2.5M+",
      label: "Total Savings",
      color: "text-blue-600"
    },
    {
      icon: Award,
      number: "5 Star",
      label: "Trustpilot Rating",
      color: "text-yellow-600"
    },
    {
      icon: Star,
      number: "99%",
      label: "Success Rate",
      color: "text-purple-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-muted-foreground">
            See why customers choose Wise Utility for their energy switching needs
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <div className={`w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-8 w-8 fill-current text-yellow-400" />
              ))}
            </div>
            <blockquote className="text-xl lg:text-2xl font-medium mb-6 italic">
              "Wise Utility helped me save over £400 a year on my energy bills. 
              The process was so simple and their customer service was excellent!"
            </blockquote>
            <cite className="text-lg opacity-90">
              Sarah Johnson, London
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
