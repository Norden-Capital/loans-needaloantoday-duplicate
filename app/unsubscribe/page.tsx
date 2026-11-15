import { Metadata } from "next";

import { getAlternateMetadata } from "@/lib/seo";
import UnsubscribeClient from "./UnsubscribeClient";

// Design: LMS/design/brand-unsubscribe/needaloantoday (same frame as /contact).
export const metadata: Metadata = {
  title: "Unsubscribe | NeedALoanToday",
  description: "Stop NeedALoanToday emails. Enter your email address and we will stop sending you emails.",
  alternates: getAlternateMetadata("/unsubscribe"),
};

export default function UnsubscribePage() {
  return <UnsubscribeClient />;
}
