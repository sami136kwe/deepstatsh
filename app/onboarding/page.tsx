import { redirect } from "next/navigation";

/** The welcome questionnaire was removed: everyone goes straight to Home. */
export default function OnboardingPage() {
  redirect("/home");
}
