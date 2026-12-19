export default function LocalMailNotice() {
  if (process.env.NODE_ENV !== "development" || process.env.SMTP_URL) return null;
  return <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900"><p className="font-semibold">Local development</p><p>Emails aren&apos;t being delivered to an inbox. Open the newest message in <code>.next/dev-mail/</code> and follow its link.</p></div>;
}
