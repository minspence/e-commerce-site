import { redirect } from "next/navigation";
import { stripe } from "@/stripe/lib/stripe";

type Props = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function Success({ searchParams }: Props) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error("Please provide a valid session_id (`cs_test_...`)");
  }

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  if (session.status === "open") {
    return redirect("/");
  }

  if (session.status === "complete") {
    const customerEmail = session.customer_details?.email;
    return (
      <section id="success">
        <p>
          We appreciate your business!
          {customerEmail && (
            <> A confirmation email will be sent to {customerEmail}.</>
          )}{" "}
          If you have any questions, please email{" "}
          <a href="mailto:orders@example.com">orders@example.com</a>.
        </p>
      </section>
    );
  }
}
