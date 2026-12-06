import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { Container } from "../components/Container/Container";
import { GermanOnly, useGermanLabel } from "../components/GermanOnly/GermanOnly";
import { DetailList } from "../components/DetailList/DetailList";
import { PostalAddress } from "../components/PostalAddress/PostalAddress";
import { site } from "../content/site";
import { pageMeta } from "../meta";
import type { Route } from "./+types/impressum";

export const meta: Route.MetaFunction = (args) =>
  pageMeta(args, "Impressum", `Impressum der ${site.legalName}, ${site.address.postalCodeAndCity}.`);

export default function Impressum() {
  const germanLabel = useGermanLabel("Impressum");
  return (
    <Container>
      <Breadcrumbs current={germanLabel} />
      <GermanOnly>
        <h1>Impressum</h1>
        <p>[[ENTWURF: Impressum vom Kunden bzw. rechtlich prüfen lassen]]</p>

        <h2>Anbieter</h2>
        <PostalAddress />

        <DetailList
          details={[
            { term: "Vertreten durch", description: `${site.managingDirector} (Geschäftsführer)` },
            {
              term: "Telefon",
              description: <a href={site.phone.href}>{site.phone.display}</a>,
            },
            {
              term: "E-Mail",
              description: <a href={site.email.href}>{site.email.display}</a>,
            },
            { term: "Registergericht", description: site.register.court },
            { term: "Registernummer", description: site.register.number },
            { term: "Institutionskennzeichen (IK)", description: site.institutionCode },
            {
              term: "Zuständige Aufsichtsbehörde",
              description: (
                <>
                  {site.supervisoryAuthority.name}
                  <br />
                  {site.supervisoryAuthority.street}
                  <br />
                  {site.supervisoryAuthority.postalCodeAndCity}
                </>
              ),
            },
          ]}
        />
      </GermanOnly>
    </Container>
  );
}
