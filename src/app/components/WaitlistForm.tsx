"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, WaitlistFormValues } from "@/lib/validations";
import { redirect } from "next/navigation";

export default function WaitlistForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues>({ resolver: zodResolver(waitlistSchema) });

  const onSubmit = async (data: WaitlistFormValues) => {
    console.log("Data form Valid", data);
    await new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });
    redirect("/success");
    // alert(`Email anda : ${data.email} valid siap dikirim`);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="up flex flex-col gap-2 w-full max-w-md mx-auto">
        <div className="down flex-grow">
          <input
            {...register("email")}
            type="email"
            placeholder="Masukan Email Anda "
            className="w-full px-4 py-3 rounded-md bg-white text-black border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1 text-left">
              {errors.email.message}
            </p>
          )}

          <div className="flex flex-col items-start">
            <div className="flex items-center mt-4">
              <input
                {...register("terms")}
                id="terms"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label
                htmlFor="terms"
                className=" ml-2 block text-sm text-gray-400"
              >
                Saya Menyetujui Syarat dan Ketentuan{" "}
                <span className="text-blue-400">
                  <a href="https://quran.com/id/pembukaan" target="_blank">
                    disini
                  </a>
                </span>
              </label>
            </div>
            {errors.terms && (
              <p className="text-red-400 text-sm mt-1">
                {errors.terms.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-400 mt-2"
          >
            {isSubmitting ? "Memeriksa Email Anda" : "Join Kami ✨"}
          </button>
        </div>
      </div>
    </form>
  );
}
