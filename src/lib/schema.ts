import { SITE } from '../config/site';

const ORG_ID = `${SITE.url}/#organization`;
const FOUNDER_ID = `${SITE.url}/#founder`;

/** The person who runs rbnetwork, as schema.org Person. */
export function founderSchema() {
  const f = SITE.founder;
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: f.name,
    jobTitle: f.jobTitle,
    homeLocation: { '@type': 'Place', name: f.location },
    url: `${SITE.url}/about/`,
    sameAs: f.sameAs,
  };
}

/** rbnetwork as schema.org Organization, tied to the person who runs it. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/icon-512.png`,
    areaServed: ['MY', 'SG'],
    founder: founderSchema(),
  };
}

/** A short reference to the Organization, for author and publisher fields. */
export function organizationRef() {
  return { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url };
}
