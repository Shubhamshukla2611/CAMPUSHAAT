import type { Metadata } from "next";
import { SignInPage } from "@/components/auth/sign-in-page";

export const metadata: Metadata = {
  title: "CampusHaat Login",
  description:
    "Sign in with your college email. Only students with verified college email addresses can join.",
};

/**
 * Sign in ("/sign-in") — the college-email login screen.
 *
 * Stitch: "CampusHaat Login Page (Exact Layout)",
 * projects/7622826422898736329/screens/e55bba43251648fdac1e21db94315b52.
 *
 * The export is a static form with no data on it, so this route
 * renders the presentational `SignInPage` directly and touches no
 * repository. Authentication itself is deliberately not implemented
 * — the screen provides the visual experience and the form
 * structure only.
 */
export default function SignIn() {
  return <SignInPage />;
}
