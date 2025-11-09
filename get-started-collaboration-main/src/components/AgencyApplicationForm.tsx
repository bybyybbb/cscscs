import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  businessName: z.string().trim().min(2, "Business name is required").max(100, "Business name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email is too long"),
  phone: z.string().trim().min(10, "Please enter a valid phone number").max(20, "Phone number is too long"),
  website: z.string().trim().max(200, "URL is too long").optional(),
  revenue: z.string().min(1, "Please select a revenue range"),
  services: z.array(z.string()).min(1, "Please select at least one service"),
  challenge: z.string().trim().min(20, "Please provide at least 20 characters").max(1000, "Challenge description is too long"),
  adsExperience: z.string().min(1, "Please select an option"),
  readiness: z.string().min(1, "Please select your readiness level"),
  referral: z.string().trim().max(100, "This field is too long").optional(),
});

type FormValues = z.infer<typeof formSchema>;

const serviceOptions = [
  { id: "mobile", label: "Mobile Detailing" },
  { id: "ceramic", label: "Ceramic Coating" },
  { id: "paint", label: "Paint Correction" },
  { id: "ppf", label: "PPF" },
  { id: "interior", label: "Interior Detailing" },
];

export default function AgencyApplicationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      businessName: "",
      email: "",
      phone: "",
      website: "",
      revenue: "",
      services: [],
      challenge: "",
      adsExperience: "",
      readiness: "",
      referral: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Application submitted:", data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
        <div className="bg-gradient-primary rounded-full p-4 mb-6 animate-glow-pulse">
          <CheckCircle2 className="w-12 h-12 text-primary-foreground" />
        </div>
        <h2 className="text-3xl font-heading font-bold uppercase mb-4">Application Received!</h2>
        <p className="text-muted-foreground text-lg max-w-md">
          We'll review your application and reach out within 24 hours if there's a fit.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4 border border-primary/20">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-semibold uppercase tracking-wide">Limited Spots Available</span>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase mb-4">
          Apply to Work With GlossWorks AI
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          We only work with a select number of car detailing companies each month to ensure results.
          Fill out the form below — if it's a fit, we'll schedule a free strategy session.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-card p-8 rounded-xl shadow-card border border-border/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="uppercase text-xs font-semibold tracking-wide">Full Name *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="John Smith" 
                      {...field} 
                      className="focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="businessName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="uppercase text-xs font-semibold tracking-wide">Business Name *</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Precision Auto Detailers" 
                      {...field}
                      className="focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="uppercase text-xs font-semibold tracking-wide">Email Address *</FormLabel>
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="john@precisiondetail.com" 
                      {...field}
                      className="focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="uppercase text-xs font-semibold tracking-wide">Phone Number *</FormLabel>
                  <FormControl>
                    <Input 
                      type="tel" 
                      placeholder="(555) 987-6543" 
                      {...field}
                      className="focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-semibold tracking-wide">
                  Website or Instagram
                </FormLabel>
                <FormControl>
                  <Input 
                    placeholder="www.precisiondetail.com or @yourhandle" 
                    {...field}
                    className="focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="revenue"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-semibold tracking-wide">
                  What's Your Monthly Revenue Range? *
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="focus:ring-2 focus:ring-primary/50 transition-all">
                      <SelectValue placeholder="Select revenue range" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="under5k">{"< $5k"}</SelectItem>
                    <SelectItem value="5k-15k">$5k–$15k</SelectItem>
                    <SelectItem value="15k-30k">$15k–$30k</SelectItem>
                    <SelectItem value="30k+">$30k+</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="services"
            render={() => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-semibold tracking-wide mb-3 block">
                  What Services Do You Offer? *
                </FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {serviceOptions.map((service) => (
                    <FormField
                      key={service.id}
                      control={form.control}
                      name="services"
                      render={({ field }) => (
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(service.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, service.id])
                                  : field.onChange(
                                      field.value?.filter((value) => value !== service.id)
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className="text-sm font-normal cursor-pointer">
                            {service.label}
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="challenge"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-semibold tracking-wide">
                  What's Your Biggest Marketing Challenge? *
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Not getting enough consistent bookings from Google..."
                    className="min-h-[100px] resize-y focus:ring-2 focus:ring-primary/50 transition-all"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="adsExperience"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-semibold tracking-wide">
                  Have You Run Ads Before? *
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="focus:ring-2 focus:ring-primary/50 transition-all">
                      <SelectValue placeholder="Select your experience" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="success">Yes, successfully</SelectItem>
                    <SelectItem value="failed">Yes, but didn't work</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="readiness"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="uppercase text-xs font-semibold tracking-wide">
                  Are You Ready to Invest in Growth? *
                </FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-2"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="ready" />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">
                        Yes, I'm ready
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="maybe" />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">
                        Maybe — I want to learn more
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="not-yet" />
                      </FormControl>
                      <FormLabel className="font-normal cursor-pointer">
                        Not yet
                      </FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="referral"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="uppercase text-xs font-semibold tracking-wide">
                  How Did You Hear About Us?
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="focus:ring-2 focus:ring-primary/50 transition-all">
                      <SelectValue placeholder="Select source" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="facebook">Facebook Ad</SelectItem>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="google">Google</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="podcast">Podcast</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="pt-4">
            <Button 
              type="submit" 
              className="w-full py-7 text-lg font-bold uppercase shadow-glow hover:shadow-intense transition-all"
            >
              Apply Now
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              We'll review your application and reach out within 24 hours if there's a fit.
            </p>
          </div>
        </form>
      </Form>
    </div>
  );
}
