import AuthPage from "../../components/AuthPage/AuthPage";
import ResetPasswordForm from "../../components/ResetPasswordForm/ResetPasswordForm";

export const instant = false;

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return <AuthPage title="Choose a new password" description="Enter a new password for your account."><ResetPasswordForm token={token} /></AuthPage>;
}
