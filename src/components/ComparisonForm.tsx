
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, ArrowRight } from "lucide-react";
import { DialogClose } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { comparisonFormSchema, ComparisonFormData } from "@/lib/validation";
import { useToast } from "@/hooks/use-toast";

interface ComparisonFormProps {
  onBack: () => void;
  mode?: "dialog" | "default";
}

const ComparisonForm = ({ onBack, mode = "default" }: ComparisonFormProps) => {
  const { toast } = useToast();

  const form = useForm<ComparisonFormData>({
    resolver: zodResolver(comparisonFormSchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      currentSupplier: "",
      email: "",
      areYouInContract: "",
      postCode: "",
      category: "",
    },
  });

  const onSubmit = async (data: ComparisonFormData) => {
    try {
      const response = await fetch("https://wiseutility.co.uk/emailer-wise-utility.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Submission failed");

      toast({
        title: "Form Submitted Successfully",
        description: "We'll contact you soon with personalized quotes.",
      });
      form.reset();
      onBack();
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    }
  };

  const XButton = mode === "dialog" ? (
    <DialogClose asChild>
      <button type="button" className="p-2 rounded hover:bg-muted transition-colors">
        <X className="h-6 w-6 text-muted-foreground" />
      </button>
    </DialogClose>
  ) : (
    <button type="button" onClick={onBack} className="p-2 rounded hover:bg-muted transition-colors">
      <X className="h-6 w-6 text-muted-foreground" />
    </button>
  );

  const MobileXButton = mode === "dialog" ? (
    <DialogClose asChild>
      <button type="button" className="p-2 rounded hover:bg-muted transition-colors">
        <X className="h-6 w-6 text-muted-foreground" />
      </button>
    </DialogClose>
  ) : (
    <button type="button" onClick={onBack} className="p-2 rounded hover:bg-muted transition-colors">
      <X className="h-6 w-6 text-muted-foreground" />
    </button>
  );

  return (
    <div className={mode === "default" ? "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" : ""}>
      <div className="bg-white rounded-2xl shadow-2xl p-2 sm:p-0 border border-border overflow-hidden max-w-4xl w-full mx-auto max-h-[98vh] flex flex-col">
        <div className="sm:flex flex-col sm:flex-row flex-1 overflow-y-auto" style={{ minHeight: 0 }}>

          {/* Left panel — desktop only */}
          <div className="hidden sm:flex flex-col justify-between items-center bg-gradient-to-b from-green-50 to-white px-6 md:px-10 lg:px-16 py-10 md:py-16 lg:py-20 w-full sm:w-2/5 border-b sm:border-b-0 sm:border-r border-border min-h-[540px]">
            <div className="w-full flex justify-start mb-8">
              {XButton}
            </div>
            <div className="flex-1 flex flex-col justify-center items-center w-full">
              <h3 className="text-3xl font-bold text-foreground mb-6 text-center">Get Your Comparison</h3>
              <p className="text-muted-foreground text-lg mb-8 text-center">Fill in your details to receive personalized quotes</p>
              <ul className="text-left text-base text-muted-foreground space-y-3">
                <li>• 100% Free &amp; No obligation</li>
                <li>• Fast, expert service</li>
                <li>• Save on your energy bills</li>
              </ul>
            </div>
          </div>

          {/* Mobile sticky header */}
          <div className="flex sm:hidden items-center justify-between px-4 py-3 border-b border-border bg-white sticky top-0 z-10">
            <div className="flex-1 text-center font-bold text-lg text-foreground">Get Your Comparison</div>
            {MobileXButton}
          </div>

          {/* Right panel — form */}
          <div className="w-full sm:w-3/5 px-2 py-4 sm:py-10 md:py-16 sm:px-4 md:px-8 xl:px-16 2xl:px-24 bg-white">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Row 1 */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" {...field} className="w-full" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your company name (optional)" {...field} className="w-full" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Row 2 */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number *</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Enter your phone number" {...field} className="w-full" />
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
                      <FormLabel>Current Supplier *</FormLabel>
                      <FormControl>
                        <select
                          {...field}
                          className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent bg-background"
                        >
                          <option value="">Select your current supplier</option>
                          <option value="british-gas">British Gas</option>
                          <option value="edf-energy">EDF Energy</option>
                          <option value="eon">E.ON</option>
                          <option value="sse">SSE</option>
                          <option value="scottish-power">Scottish Power</option>
                          <option value="npower">Npower</option>
                          <option value="other">Other</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Row 3 */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Enter your email" {...field} className="w-full" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="areYouInContract"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Are You In Contract? *</FormLabel>
                      <FormControl>
                        <select
                          {...field}
                          className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent bg-background"
                        >
                          <option value="">Select an option</option>
                          <option value="yes">Yes</option>
                          <option value="no">No</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Row 4 */}
                <FormField
                  control={form.control}
                  name="postCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Post Code *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your Post Code" {...field} className="w-full" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category *</FormLabel>
                      <FormControl>
                        <select
                          {...field}
                          className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent bg-background"
                        >
                          <option value="">Select a category</option>
                          <option value="energy">Energy</option>
                          <option value="gas-electric">Gas &amp; Electric</option>
                          <option value="business-energy">Business Energy</option>
                          <option value="waste">Waste</option>
                          <option value="water">Water</option>
                          <option value="business-insurance">Business Insurance</option>
                          <option value="telecoms">Telecoms</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit — full width */}
                <div className="col-span-1 sm:col-span-2">
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg group"
                  >
                    {form.formState.isSubmitting ? "Processing..." : "Get My Quotes"}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

              </form>
            </Form>
            <div className="text-center text-sm text-muted-foreground mt-3">
              We'll contact you with the best available deals • 100% Free • No obligation
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ComparisonForm;
