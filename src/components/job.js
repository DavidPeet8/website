import React, { useState } from "react"

import Location from "./location"

const Role = ({ title, team }) => (
	<p className="job-role">
		{title} <span>/ {team ?? "-"}</span>
	</p>
)

const Job = ({ id, company, url, title, team, time, location, roles, splash, image, hidden, children }) => {
	const [open, setOpen] = useState(false)

	return (
		<article id={id} className="job" hidden={hidden}>
			<img className="job-logo" src={image.publicURL} alt="" />
			<div className="job-summary">
				<div className="job-heading">
					<h3>
						<a href={url}>{company}</a>
					</h3>
					<Location>{location}</Location>
					<p className="meta">{time}</p>
				</div>
				{!roles && <Role title={title} team={team} />}
				<p>{splash}</p>
				{roles && (
					<ol className="job-timeline">
						{roles.map((role) => (
							<li key={role.title + role.team} className={role.time.endsWith("Present") ? "current" : undefined}>
								<Role {...role} />
								<p className="meta">{role.time}</p>
							</li>
						))}
					</ol>
				)}
			</div>
			<button
				type="button"
				className="job-toggle"
				aria-expanded={open}
				aria-controls={`${id}-details`}
				aria-label={`${open ? "Show less" : "Show more"} about ${company}, ${title}`}
				onClick={() => setOpen(!open)}
				data-umami-event={open ? undefined : "Show more"}
				data-umami-event-company={company}
				data-umami-event-role={title}
			>
				{open ? "Show less" : "Show more"}
			</button>
			<div id={`${id}-details`} className="job-details prose" hidden={!open}>
				{children}
			</div>
		</article>
	)
}

export default Job
