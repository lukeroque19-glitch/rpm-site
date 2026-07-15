import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${site.name}, including SMS messaging terms.`,
};

export default function TermsPage() {
  return (
    <section className="pt-32 pb-24 sm:pt-40">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-ink-muted">Last updated: July 15, 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-soft">
          <div>
            <h2 className="text-lg font-semibold text-ink">Agreement</h2>
            <p className="mt-2">
              By using this website or engaging {site.name} (&quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;) for services, you agree to
              these terms. If you do not agree, please do not use the site or
              our services.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Services</h2>
            <p className="mt-2">
              We provide Google Ads management and missed-call text-back
              automation for local service businesses. Specific deliverables,
              pricing, and timelines are agreed with each client individually.
              We work month to month; either party may end the engagement with
              notice. Results depend on many factors (market, budget, seasonality)
              and are not guaranteed.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">SMS messaging terms</h2>
            <p className="mt-2">
              By providing your phone number and opting in, you agree to
              receive text messages from {site.name} related to your inquiry or
              our services, including replies to missed calls, scheduling, and
              follow-ups.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Message frequency varies based on your interaction with us.</li>
              <li>Message and data rates may apply depending on your carrier and plan.</li>
              <li>
                Reply <strong>STOP</strong> at any time to opt out of further
                messages. After you send STOP, we will confirm your opt-out and
                send no further messages unless you re-subscribe.
              </li>
              <li>
                Reply <strong>HELP</strong> for assistance, or contact us at{" "}
                {site.email}.
              </li>
              <li>Carriers are not liable for delayed or undelivered messages.</li>
              <li>
                Mobile opt-in data and consent will not be shared with or sold
                to third parties or affiliates for marketing or promotional
                purposes. See our Privacy Policy for details.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Website use</h2>
            <p className="mt-2">
              Content on this site is provided for general information and may
              be updated at any time. You agree not to misuse the site,
              attempt to disrupt it, or use it for unlawful purposes. All site
              content and branding are owned by {site.name} and may not be
              copied without permission.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">
              Limitation of liability
            </h2>
            <p className="mt-2">
              To the fullest extent permitted by law, {site.name} is not liable
              for indirect, incidental, or consequential damages arising from
              use of this website or our services. Our total liability for any
              claim is limited to the amounts paid to us for the services at
              issue.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Changes</h2>
            <p className="mt-2">
              We may update these terms from time to time. Continued use of
              the site or our services after changes take effect constitutes
              acceptance of the updated terms.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-ink">Contact</h2>
            <p className="mt-2">
              Questions about these terms? Contact {site.name} at {site.email}{" "}
              or {site.phone}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
