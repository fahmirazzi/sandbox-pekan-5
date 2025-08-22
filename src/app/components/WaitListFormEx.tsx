// components/WaitlistForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, WaitlistFormValues } from "@/lib/validations";

export default function WaitlistForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
  });

  const onSubmit = async (data: WaitlistFormValues) => {
    console.log("Data form valid:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert(`Email "${data.email}" valid dan siap dikirim!`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="flex gap-2 w-full max-w-md mx-auto">
        <div className="flex-grow">
          <input
            {...register("email")}
            type="email"
            placeholder="Enter your email..."
            className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1 text-left">
              {errors.email.message}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
          >
            {isSubmitting ? "Checking..." : "Join Waitlist"}
          </button>
        </div>
        <div className="flex items-center justify-center">
          <input
            {...register("terms")}
            id="terms"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="terms" className="ml-2 block text-sm text-gray-400">
            I accept the terms and services.
          </label>
        </div>
        {errors.terms && (
          <p className="text-red-400 text-sm mt-1">{errors.terms.message}</p>
        )}
      </div>
    </form>
  );
}
