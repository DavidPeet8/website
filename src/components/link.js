import React from "react"

const EVENTS = {
	"www.linkedin.com": "LinkedIn click",
	"github.com": "GitHub click",
}

// Umami records a click on any element that has a data-umami-event attribute
const Link = ({ href, children, ...props }) => {
	const event = EVENTS[href.match(/^https:\/\/([^/]+)/)?.[1]]

	return (
		<a href={href} {...props} data-umami-event={event} data-umami-event-url={event && href}>
			{children}
		</a>
	)
}

export default Link
