import React from "react"

export { wrapRootElement } from "./gatsby-browser"

export const onRenderBody = ({ setHeadComponents }) =>
	setHeadComponents([
		<script
			key="umami"
			defer
			src="https://cloud.umami.is/script.js"
			data-website-id="e9f761d1-0f48-41f0-b702-b268dddcc919"
			// Keeps local visits out of the stats
			data-domains="website.davidpeet.me"
			// Otherwise the nav's section links count as extra page views
			data-exclude-hash="true"
		/>,
	])
