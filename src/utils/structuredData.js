import profile from "../images/profile.webp"

const SITE = "https://website.davidpeet.me"

// Tells search engines which David Peet this is, and that these profiles are the same person
export const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${SITE}/#website`,
			name: "David Peet",
			url: `${SITE}/`,
		},
		{
			"@type": "ProfilePage",
			"@id": `${SITE}/#profile`,
			url: `${SITE}/`,
			isPartOf: { "@id": `${SITE}/#website` },
			mainEntity: {
				"@type": "Person",
				"@id": `${SITE}/#david`,
				name: "David Peet",
				url: `${SITE}/`,
				image: SITE + profile,
				jobTitle: "Senior Software Engineer",
				worksFor: { "@type": "Organization", name: "Uber", url: "https://www.uber.com/" },
				homeLocation: { "@type": "City", name: "New York City" },
				sameAs: ["https://www.linkedin.com/in/dapeet/", "https://github.com/DavidPeet8"],
			},
		},
	],
}
