import { TrustPage } from "@/components/content/TrustPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `Contact — ${site.name}`,
  description: `Contact ${site.author.name}, who runs ${site.name}, about a correction, a default, or a size you would like worked out.`,
  path: "/contact",
});

export default function ContactPage() {
  const address = site.mailingAddress;

  return (
    <TrustPage
      path="/contact"
      title="Contact"
      lede={`${site.name} is run by ${site.author.name}. Write about a correction, a default, or a size you would like worked out.`}
    >
      <p>
        Email{" "}
        <a className="underline decoration-line underline-offset-4" href={`mailto:${site.contactEmail}`}>
          {site.contactEmail}
        </a>
        . There is no account to sign in to, and the calculator does not keep a copy of what you typed.
      </p>
      {address.length > 0 ? (
        <address className="not-italic">
          {address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      ) : (
        <p>
          Email is the best way to reach me. Corrections to a default or a worked example are read and fixed, and the
          page notes the date it was checked.
        </p>
      )}
    </TrustPage>
  );
}
