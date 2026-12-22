import React from "react"

const PageHead = ({ title, description, path }) => (
	<>
		<html lang="en" />
		<title>{title}</title>
		<meta name="description" content={description} />
		<meta name="author" content="David Peet" />
		<meta property="og:image" content="https://website.davidpeet.me/images/opengraph.png" />
		<meta property="og:type" content="website" />
		<meta property="og:url" content={`https://website.davidpeet.me${path}`} />
		<meta property="og:title" content={title} />
		<meta property="og:description" content={description} />
	</>
)

export default PageHead
