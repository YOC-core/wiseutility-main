import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Zap, Shield, TrendingDown } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { z } from "zod";
import { sanitizeInput } from "@/lib/validation";
import ComparisonForm from "./ComparisonForm";

// Validation schema for the initial form
const initialFormSchema = z.object({
  postcode: z.string()
    .min(5, "Please enter a valid postcode")
    .max(8, "Postcode too long")
    .regex(/^[A-Z]{1,2}[0-9][A-Z0-9]?\s?[0-9][A-Z]{2}$/i, "Please enter a valid UK postcode")
    .transform((val) => sanitizeInput(val.toUpperCase())),
  
  currentSupplier: z.string()
    .min(1, "Please select your current supplier")
});

type InitialFormData = z.infer<typeof initialFormSchema>;

const Hero = () => {
  const [showForm, setShowForm] = useState(false);

  const form = useForm<InitialFormData>({
    resolver: zodResolver(initialFormSchema),
    defaultValues: {
      postcode: "",
      currentSupplier: ""
    }
  });

  const handleCompareClick = () => {
    setShowForm(true);
  };

  const handleBackToInitial = () => {
    setShowForm(false);
  };

  const onSubmit = (data: InitialFormData) => {
    // Proceed to detailed form after validation
    setShowForm(true);
  };

  return (
    <section className="relative bg-gradient-to-br from-green-50 via-blue-50 to-white py-20 lg:py-32 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 animate-pulse">
          <Zap className="h-8 w-8 text-green-600/20" />
        </div>
        <div className="absolute top-40 right-20 animate-bounce">
          <Shield className="h-6 w-6 text-blue-600/20" />
        </div>
        <div className="absolute bottom-40 left-20 animate-pulse delay-300">
          <TrendingDown className="h-10 w-10 text-green-600/20" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in">
                Find Better 
                <span className="text-green-600 relative inline-block">
                  Energy Deals
                  <Zap className="absolute -top-2 -right-8 h-6 w-6 text-yellow-500 animate-bounce" />
                </span> 
                <br />
                <span className="text-blue-600">Save Money</span> Today
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in delay-200">
                Compare gas and electricity prices from top UK suppliers. 
                Switch in minutes and start saving on your energy bills.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in delay-300">
              <Button 
                size="lg" 
                className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 group transform hover:scale-105 transition-all duration-200 hover:shadow-lg"
                onClick={handleCompareClick}
              >
                Compare Prices Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                asChild
                className="text-lg px-8 py-6 border-2 hover:shadow-md transform hover:scale-105 transition-all duration-200"
              >
                <a href="tel:02035423666">Call 0203 542 3666</a>
              </Button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-2 group cursor-pointer">
                <Zap className="h-5 w-5 text-green-600 group-hover:animate-pulse" />
                <span className="text-sm font-medium group-hover:text-green-600 transition-colors">Quick Switch</span>
              </div>
              <div className="flex items-center space-x-2 group cursor-pointer">
                <Shield className="h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium group-hover:text-blue-600 transition-colors">100% Secure</span>
              </div>
              <div className="flex items-center space-x-2 group cursor-pointer">
                <TrendingDown className="h-5 w-5 text-green-600 group-hover:animate-bounce" />
                <span className="text-sm font-medium group-hover:text-green-600 transition-colors">Lower Bills</span>
              </div>
            </div>
          </div>

          <div className="relative">
            {!showForm ? (
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-border transform hover:scale-105 transition-all duration-300 hover:shadow-3xl">
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
                      Start Your Comparison
                      <Zap className="h-6 w-6 text-yellow-500 animate-pulse" />
                    </h3>
                    <p className="text-muted-foreground">
                      Enter your postcode to see available deals
                    </p>
                  </div>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="postcode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Postcode</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="e.g. SW1A 1AA"
                                {...field}
                                className="w-full transition-all duration-200 hover:border-green-300"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="currentSupplier"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Current Supplier</FormLabel>
                            <FormControl>
                              <select 
                                {...field}
                                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all duration-200 hover:border-green-300"
                              >
                                <option value="">Select your supplier</option>
                                <option value="british-gas">British Gas</option>
                                <option value="edf-energy">EDF Energy</option>
                                <option value="eon">E.ON</option>
                                <option value="sse">SSE</option>
                                <option value="other">Other</option>
                              </select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg group transform hover:scale-105 transition-all duration-200 hover:shadow-lg"
                      >
                        Compare Deals
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </form>
                  </Form>

                  <div className="text-center text-sm text-muted-foreground">
                    Free comparison • No obligation • Takes 2 minutes
                  </div>
                </div>
              </div>
            ) : (
              <ComparisonForm onBack={handleBackToInitial} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
