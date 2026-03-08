import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaRegEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { supabase } from "@/helper/supabase";
import { useAuth } from "@/hooks/auth.store";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function SignIN() {
  const { setSession } = useAuth();
  const [loading, setLoading] = useState(false);
  const [seePassword, setseePassword] = useState(false);
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const navigate = useNavigate();
  async function onSubmit(values) {
    try {
      setLoading(true);

      const response = await axios.post("/api/user/sign-in", values);

      const { access_token, refresh_token } = response.data.data;

      const { data } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      setSession(data.session);

      toast.success(response.data.message);

      form.reset();
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message ?? "Something went wrong!!";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 py-10 px-10">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Signin</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>

                    <FormControl>
                      <Input placeholder="example@email.com" {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>

                    <FormControl>
                      <div className="relative">
                        <Input
                          type={seePassword ? "text" : "password"}
                          placeholder="Enter password"
                          {...field}
                        />

                        <button
                          type="button"
                          onClick={() => setseePassword((prev) => !prev)}
                          className="absolute right-3 top-1/2 -translate-y-1/2"
                        >
                          {seePassword ? (
                            <FaRegEye size={18} />
                          ) : (
                            <LuEyeClosed size={18} />
                          )}
                        </button>
                      </div>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                className="w-full flex items-center justify-center gap-2 cursor-pointer"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader className="animate-spin" size={18} />
                    Signing up...
                  </>
                ) : (
                  "Signin"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
