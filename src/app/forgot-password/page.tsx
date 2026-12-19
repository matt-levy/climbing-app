import AuthPage from "../../components/AuthPage/AuthPage";
import EmailLinkForm from "../../components/EmailLinkForm/EmailLinkForm";
import LocalMailNotice from "../../components/LocalMailNotice/LocalMailNotice";

export default function ForgotPasswordPage() {
  return <AuthPage title="Reset your password" description="Enter your email and we'll send you a link to choose a new password."><LocalMailNotice /><EmailLinkForm purpose="reset" /></AuthPage>;
}
