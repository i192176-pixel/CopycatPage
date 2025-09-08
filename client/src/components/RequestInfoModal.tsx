import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertLeadRequestSchema, type InsertLeadRequest } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface RequestInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RequestInfoModal({ isOpen, onClose }: RequestInfoModalProps) {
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
      onClose();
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-gray-800 text-center" data-testid="modal-title">
            Request More Information
          </DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name *</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="modal-input-first-name" />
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
                      <Input {...field} data-testid="modal-input-last-name" />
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
                    <Input type="email" {...field} data-testid="modal-input-email" />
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
                    <Input type="tel" {...field} data-testid="modal-input-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="programInterest"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Program Interest</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="modal-select-program">
                        <SelectValue placeholder="Select a program" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Cybersecurity Bootcamp">Cybersecurity Bootcamp</SelectItem>
                      <SelectItem value="Data Analytics Bootcamp">Data Analytics Bootcamp</SelectItem>
                      <SelectItem value="Software Engineering Bootcamp">Software Engineering Bootcamp</SelectItem>
                      <SelectItem value="IT Technician Bootcamp">IT Technician Bootcamp</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button 
              type="submit" 
              className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-primary/90"
              disabled={submitRequestMutation.isPending}
              data-testid="modal-button-submit"
            >
              {submitRequestMutation.isPending ? "SUBMITTING..." : "SUBMIT REQUEST"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
