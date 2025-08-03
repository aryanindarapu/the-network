"use server";

import { z } from "zod";

const jobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  company: z.string().min(2, "Company must be at least 2 characters"),
  jobType: z.enum(["Full-time", "Part-time", "Internship"]),
  term: z.string().min(2, "Term is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  contactEmail: z.string().email("Invalid email address"),
  active: z.boolean().default(true),
});

export type FormState = {
  message: string;
  errors?: {
    [key: string]: string[] | undefined;
  };
};

export async function createJob(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = jobSchema.safeParse({
    title: formData.get("title"),
    company: formData.get("company"),
    jobType: formData.get("jobType"),
    term: formData.get("term"),
    description: formData.get("description"),
    contactEmail: formData.get("contactEmail"),
    active: formData.get("active") === 'on',
  });

  if (!validatedFields.success) {
    return {
      message: "Failed to create job. Please check the fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Here you would typically save the data to a database
  console.log("New job submission:", validatedFields.data);

  // For demonstration, we'll just return a success message.
  // In a real app, you would probably redirect the user.
  // redirect('/jobs');
  return { message: "Job posted successfully!" };
}
