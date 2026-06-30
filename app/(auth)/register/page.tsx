import AuthLayout from "@/components/auth/AuthLayout";
import RegisterForm from "@/components/auth/RegisterForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ctrl+Tomorrow | Create Node",
  description: "Establish your LMLS protocol.",
};

/**
 * PAGE: Register
 * Path: /register
 * Logic: Wraps the RegisterForm in the shared AuthLayout.
 */
export default function RegisterPage() {
  return (
    <AuthLayout 
      title="Create Credentials" 
      subtitle="Establish a new recovery profile and initialize the autonomous agent swarm."
    >
      <RegisterForm />
    </AuthLayout>
  );
}