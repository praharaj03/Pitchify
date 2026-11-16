import StartupForm from "@/components/StartupForm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Share Your Startup Pitch",
  robots: { index: false, follow: false },
  alternates: { canonical: "/startup/create" },
};

const Page = async () => {
  const session = await auth();

  if (!session?.id) redirect("/api/auth/signin?callbackUrl=/startup/create");

  return (
    <>
      <section className="pink_container min-h-[230px]!">
        <h1 className="heading">Submit Your Startup</h1>
      </section>

      <StartupForm />
    </>
  );
};

export default Page;
