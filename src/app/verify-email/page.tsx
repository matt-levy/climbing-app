import AuthPage from "../../components/AuthPage/AuthPage";
import EmailLinkForm from "../../components/EmailLinkForm/EmailLinkForm";
import LocalMailNotice from "../../components/LocalMailNotice/LocalMailNotice";

export const instant = false;

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <AuthPage title="Verify your email" description="Enter your email to request another verification link."><LocalMailNotice /><EmailLinkForm purpose="verify" next={next} /></AuthPage>;
}
