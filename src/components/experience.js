import React, { useState } from "react"

import Job from "./job"
import { getContent } from "../utils/entries"

import "../styling/experience.sass"

const RECENT = 4

const Experience = ({ entries }) => {
	const [showAll, setShowAll] = useState(false)
	const jobs = entries.filter(({ frontmatter }) => frontmatter.type === "position")
	const visible = showAll ? jobs : jobs.slice(0, RECENT)

	return (
		<>
			<div className="jobs">
				{visible.map(({ frontmatter, parent }) => {
					const Content = getContent(parent.relativePath)
					return (
						<Job key={parent.relativePath} id={`position-${parent.name}`} {...frontmatter}>
							<Content />
						</Job>
					)
				})}
			</div>

			{jobs.length > RECENT && (
				<button type="button" className="jobs-toggle" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
					{showAll ? "Hide earlier roles" : `Show ${jobs.length - RECENT} earlier roles`}
				</button>
			)}
		</>
	)
}

export default Experience
