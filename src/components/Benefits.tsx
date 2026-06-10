
import { CheckCircle, Clock, Shield, Phone } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { WideDialogContent } from "@/components/ui/dialog";
import ComparisonForm from "@/components/ComparisonForm";

const Benefits = () => {
  const benefits = [
    {
      icon: CheckCircle,
      title: "100% Free Service",
      description: "Our comparison service is completely free with no hidden charges."
    },
    {
      icon: Clock,
      title: "Quick & Easy",
      description: "Compare deals and switch suppliers in just a few minutes online."
    },
    {
      icon: Shield,
      title: "Secure & Regulated",
      description: "We're fully regulated and your data is always kept secure and private."
    },
    {
      icon: Phone,
      title: "Expert Support",
      description: "Our energy experts are here to help you find the perfect deal."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-green-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Why Choose Wise Utility?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We make energy switching simple, secure, and completely free.
            Join thousands of satisfied customers who've saved with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                <benefit.icon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Ready to Start Saving?
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Compare energy deals now and see how much you could save on your bills.
            It takes just 2 minutes and could save you hundreds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog>
              <DialogTrigger asChild>
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
                  Compare Deals Now
                </button>
              </DialogTrigger>
              <WideDialogContent className="max-w-2xl p-0 bg-transparent border-none shadow-none">
                <ComparisonForm mode="dialog" onBack={() => {}} />
              </WideDialogContent>
            </Dialog>
            <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Call 0203 542 3666
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
