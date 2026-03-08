import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const formSchema = z.object({
  experience: z.coerce.number().min(0, "Exp can't be negative"),
  isAvailable: z.coerce.boolean(),
  city: z.string().min(1, "City is required"),
  area: z.string().min(1, "Area is required"),
  skills: z.array(z.string()).min(1, "At least one skill required"),
});

export default function ProviderDetails() {
  function validWord(word) {
    if (typeof word !== "string" || word.length === 0) return "";

    const firstLetter = word[0].toUpperCase();
    const remainingLetters = word.slice(1).toLowerCase();

    return firstLetter + remainingLetters;
  }

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      experience: 0,
      isAvailable: true,
      city: "",
      area: "",
      skills: [],
    },
  });

  async function onSubmit(values) {
    console.log(values);
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 py-10 px-10">
      <Card className="w-[450px]">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Enter Your Details
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {/* Experience */}

              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience (years)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter experience (in numbers)"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Availability */}

              <FormField
                control={form.control}
                name="isAvailable"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Are you available?</FormLabel>

                    <FormControl>
                      <RadioGroup
                        onValueChange={(val) => field.onChange(val === "true")}
                        defaultValue={String(field.value)}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="true" id="yes" />
                          <label htmlFor="yes">Yes</label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="false" id="no" />
                          <label htmlFor="no">No</label>
                        </div>
                      </RadioGroup>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* City */}

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>

                    <FormControl>
                      <Input
                        placeholder="Enter city"
                        {...field}
                        onChange={(e) => {
                          const word = validWord(e.target.value);
                          field.onChange(word);
                        }}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Area */}

              <FormField
                control={form.control}
                name="area"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Area</FormLabel>

                    <FormControl>
                      <Input
                        placeholder="Enter area"
                        {...field}
                        onChange={(e) => {
                          const word = validWord(e.target.value);
                          field.onChange(word);
                        }}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Skills */}

              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills</FormLabel>

                    <FormControl>
                      <Input
                        placeholder="home cleaning, pipe repair"
                        onChange={(e) => {
                          const skills = e.target.value
                            .split(",")
                            .map((skill) =>
                              skill.trim().toUpperCase().replaceAll(" ", "_"),
                            );

                          field.onChange(skills);
                        }}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button className="w-full" type="submit">
                Submit
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
