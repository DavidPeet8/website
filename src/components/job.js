import React, { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faLocationDot } from "@fortawesome/free-solid-svg-icons"

const Job = ({ id, company, url, title, time, location, roles, splash, image, children }) => {
	const [open, setOpen] = useState(false)

	return (
		<article id={id} className="job">
			<img className="job-logo" src={image.publicURL} alt="" />
			<div className="job-summary">
				<h3>
					<a href={url}>{company}</a>
				</h3>
				{!roles && <p className="job-role">{title}</p>}
				<p>{splash}</p>
				{roles && (
					<ol className="job-timeline">
						{roles.map((role) => (
							<li key={role.title}>
								<p className="job-role">{role.title}</p>
								<p className="job-time">{role.time}</p>
							</li>
						))}
					</ol>
				)}
			</div>
			<div className="job-meta">
				<p className="job-time">{time}</p>
				<p>
					<FontAwesomeIcon icon={faLocationDot} /> {location}
				</p>
			</div>
			<button
				type="button"
				className="job-toggle"
				aria-expanded={open}
				aria-controls={`${id}-details`}
				aria-label={`${open ? "Show less" : "Show more"} about ${company}, ${title}`}
				onClick={() => setOpen(!open)}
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
