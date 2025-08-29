"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, WaitlistFormValues } from "@/lib/validations";
// import { redirect } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

export default function WaitlistForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<WaitlistFormValues>({ resolver: zodResolver(waitlistSchema) });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: WaitlistFormValues) => {
      const response = await fetch("https://youmi.free.beeceptor.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error("Gagal Mendaftar Silahkan Coba Lagi");
      }
      return response.json();
    },
    onSuccess: () => {
      console.log("Yeay");
      setIsSuccess(true);
      // reset();
    },
    onError: (error) => {
      console.error("Ada Error :", error);
      alert("Ada kesalahan saat Menghubungi Server, Silahkan Coba Lagi");
    },
  });

  const onSubmit = (data: WaitlistFormValues) => {
    mutate(data);
    toast(`Pendaftaran dengan Email : ${data.email} berhasil`, {
      action: { label: "shap 🫡", onClick: () => reset() },
    });
    // alert(`Email anda : ${data.email} valid siap dikirim`);
  };
  // if (isSuccess) {
  //   redirect("/success");
  // }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="up flex flex-col gap-2 w-full max-w-md mx-auto">
        <div className="down flex flex-col gap-2">
          <div>
            <input
              {...register("nama")}
              type="text"
              placeholder="Masukan Nama Lengkap Anda"
              className="w-full px-4  py-3 rounded-md bg-white text-black border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.nama && (
              <p className="text-red-400 text-sm mt-1 text-left">
                {errors.nama.message}
              </p>
            )}
          </div>
          <div>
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
          </div>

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
            disabled={isPending}
            className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-400 mt-2"
          >
            {isSubmitting ? "Memeriksa Email Anda" : "Join Kami ✨"}
          </button>
        </div>
      </div>
    </form>
  );
}
