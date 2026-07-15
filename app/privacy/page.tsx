import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.name}, including how we handle SMS and phone data.`,
};

export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-24 sm:pt-40">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-muted">Last updated: July 15, 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-soft">
          <div>
            <h2 className="text-lg font-semibold text-ink">Who we are</h2>
            <p className="mt-2">
               {site.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), owned
              and operated by Luke Roque, provides Google Ads management and
              missed-call text-back services to local service businesses. This policy explains what
              information we collect, how we use it, and the choices you have.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">
              Information we collect
            </h2>
            <p className="mt-2">
              When you contact us, book a call, or use our services, we may
              collect: your name, business name, email address, phone number,
              and any information you choose to share in messages or on calls.
              We also collect standard website analytics data such as pages
              visited and general location.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">
              How we use your information
            </h2>
            <p className="mt-2">
              We use your information to respond to inquiries, schedule and
              conduct strategy calls, provide and improve our services, send
              service-related communications you have requested, and comply
              with legal obligations. We do not sell your personal information.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">
              SMS/text messaging and consent
            </h2>
            <p className="mt-2">
              If you provide your phone number and opt in to receive text
              messages from us, you consent to receive SMS messages related to
              your inquiry or our services (for example, replies to a missed
              call, appointment reminders, or follow-ups). Message frequency
              varies. Message and data rates may apply.
            </p>
            <p className="mt-2">
              You can opt out at any time by replying <strong>STOP</strong> to
              any message. Reply <strong>HELP</strong> for help, or contact us
              at {site.email}.
            </p>
            <p className="mt-2 font-medium text-ink">
              No mobile opt-in data or consent information will be shared with
              or sold to third parties or affiliates for marketing or
              promotional purposes. Text messaging originator opt-in data and
              consent will not be shared with any third parties, excluding
              service providers acting on our behalf solely to deliver
              messages.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">
              Sharing of information
            </h2>
            <p className="mt-2">
              We share information only with service providers who help us
              operate our business (such as scheduling, messaging, and
              analytics platforms), and only as needed to provide our services.
              These providers are bound by their own privacy and security
              obligations. We may also disclose information if required by law.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Data retention and security</h2>
            <p className="mt-2">
              We keep personal information only as long as needed for the
              purposes described above, and we use reasonable administrative
              and technical safeguards to protect it.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Your choices</h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your
              personal information by contacting us at {site.email}. To stop
              receiving texts, reply STOP to any message.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Contact</h2>
            <p className="mt-2">
              Questions about this policy? Contact {site.name} at {site.email}{" "}
              or {site.phone}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
