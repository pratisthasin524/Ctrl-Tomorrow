import AuthLayout from "@/components/auth/AuthLayout";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Ctrl+Tomorrow | Session Authentication",
  description: "Secure node access for LMLS agents.",
};

export default function LoginPage() {
  return (
    <AuthLayout 
      title="Terminal Access" 
      subtitle="Input credentials to access your deadline recovery nodes."
    >
      <LoginForm />
    </AuthLayout>
  );
}