import React from "react"

const SITE = "https://website.davidpeet.me"

const PageHead = ({ title, description, path, children }) => (
	<>
		<html lang="en" />
		<title>{title}</title>
		<meta name="description" content={description} />
		<meta name="author" content="David Peet" />
		{/* Tagged links, such as the one on LinkedIn, would otherwise count as separate pages */}
		<link rel="canonical" href={SITE + path} />
		<meta property="og:site_name" content="David Peet" />
		<meta property="og:image" content={`${SITE}/images/opengraph.png`} />
		<meta property="og:type" content="website" />
		<meta property="og:url" content={SITE + path} />
		<meta property="og:title" content={title} />
		<meta property="og:description" content={description} />
		<meta name="twitter:card" content="summary_large_image" />
		{children}
	</>
)

export default PageHead
