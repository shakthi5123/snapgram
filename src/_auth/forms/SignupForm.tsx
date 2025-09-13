import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import {
  FormControl,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { SignupValidation } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import Loader from "@/components/ui/shared/Loader";
import { createUserAccount } from "@/lib/appwrite/api";
const SignupForm = () => {
  const isLoading = false;

  const form = useForm<z.infer<typeof SignupValidation>>({
    resolver: zodResolver(SignupValidation),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      username: "",
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof SignupValidation>) {
   const newUser = await createUserAccount(values) 

   console.log("New User Created:", newUser); 
  }

  return (
    <Form {...form}>
      <div className="sm:w-420 flex-center flex-col">
        <img src="/assets/images/logo.svg" alt="logo" />
        <h2 className="text-xl font-bold md:text-2xl md:font-bold pt-5 sm:pt-12">
          Create a new account
        </h2>
        <p
          className="text-sm font-medium md:text-base md:font-normal mt-[25px] mb-6"
          style={{ color: "#b4b0f4" }}
        >
          To use Snapgram, please entre your details
        </p>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex  flex-col gap-5 w-full mt-4"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input type="text" className="shad-input" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input type="text" className="shad-input" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="text" className="shad-input" {...field} />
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
                  <Input type="password" className="shad-input" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="shad-button_primary bg-[#6f68d1] text-white">
            {isLoading ? (
              <div className="flex items-center justify-center gap-2"> 
              <Loader /> Loading...
              </div>
            ) : "Sign Up"}
          </Button>

          <p className="text-small-regular text-[#b6b6b6] text-center mt-2 ">Already have an account? <Link to= "/sign-in" className="text-[#6f68d1]">Log in</Link>  </p>
        </form>
      </div>
    </Form>
  );
};

export default SignupForm;
