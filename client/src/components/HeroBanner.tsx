import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertLeadRequestSchema, type InsertLeadRequest } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface HeroBannerProps {
  onRequestInfo: () => void;
}

export default function HeroBanner({ onRequestInfo }: HeroBannerProps) {
  const { toast } = useToast();
  
  const form = useForm<InsertLeadRequest>({
    resolver: zodResolver(insertLeadRequestSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      programInterest: "Cybersecurity Bootcamp",
    },
  });

  const submitRequestMutation = useMutation({
    mutationFn: async (data: InsertLeadRequest) => {
      return apiRequest("POST", "/api/lead-requests", data);
    },
    onSuccess: () => {
      toast({
        title: "Request Submitted",
        description: "Thank you for your interest! An admissions advisor will contact you soon.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
      console.error("Failed to submit lead request:", error);
    },
  });

  const onSubmit = (data: InsertLeadRequest) => {
    submitRequestMutation.mutate(data);
  };

  return (
    <section className="heroBanner_area">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="hero-content z-10 relative">
            <div className="mb-6">
              {/* Fortune Education Award Badge */}
              <img 
                src="https://di3xp7dfi3cq.cloudfront.net/media/wysiwyg/marketing/static/award-symbol-yellow.webp" 
                alt="Fortune Education Award" 
                className="w-24 h-24 mb-4"
                data-testid="award-badge"
              />
              <p className="text-yellow-400 text-sm font-medium">
                QuickStart's Cybersecurity Bootcamp was recognized as the Best Cybersecurity Bootcamp for Real-world Training in 2024 by Fortune Education.
              </p>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="hero-title">
              Online Cybersecurity Bootcamp
            </h1>
            
            <p className="text-xl mb-8 opacity-90" data-testid="hero-description">
              With cybersecurity employment predicted to grow 32% by 2032, there's never been a better time to grow your IT skill set and earn an industry-aligned cyber security certification.
            </p>
            
            <p className="text-lg mb-8 opacity-90" data-testid="hero-subtitle">
              The University of Texas at Arlington's 100% online Cybersecurity Bootcamp can prepare you to become a cybersecurity professional in 10-18 weeks.
            </p>

            {/* Key Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center" data-testid="info-card-duration">
                <h3 className="font-semibold text-white">Duration</h3>
                <p className="text-white/90">12-18 Weeks</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center" data-testid="info-card-part-time">
                <h3 className="font-semibold text-white">Part-Time Cohort</h3>
                <p className="text-white/90">Sep 22, 2025</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center" data-testid="info-card-full-time">
                <h3 className="font-semibold text-white">Full-Time Cohort</h3>
                <p className="text-white/90">Nov 03, 2025</p>
              </div>
            </div>

            <button 
              onClick={onRequestInfo}
              className="inline-block bg-yellow-500 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-colors"
              data-testid="button-request-info-hero"
            >
              REQUEST MORE INFO
            </button>
          </div>

          {/* Hero Form */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl" data-testid="hero-form">
            <h2 className="text-2xl font-bold text-gray-800 mb-6" data-testid="form-title">Request More Information</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name *</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-first-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name *</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-last-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} data-testid="input-email" />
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
                      <FormLabel>Phone *</FormLabel>
                      <FormControl>
                        <Input type="tel" {...field} data-testid="input-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-primary/90"
                  disabled={submitRequestMutation.isPending}
                  data-testid="button-submit-form"
                >
                  {submitRequestMutation.isPending ? "SUBMITTING..." : "GET MORE INFO"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
