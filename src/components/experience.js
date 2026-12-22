import React, { useState } from "react"

import Job from "./job"
import { getContent } from "../utils/entries"

import "../styling/experience.sass"

const RECENT = 3

const Experience = ({ entries }) => {
	const [showAll, setShowAll] = useState(false)
	const jobs = entries.filter(({ frontmatter }) => frontmatter.type === "position")

	return (
		<>
			<div className="jobs">
				{jobs.map(({ frontmatter, parent }, i) => {
					const Content = getContent(parent.relativePath)
					return (
						// Earlier roles are hidden rather than left out, so search engines can still read them
						<Job
							key={parent.relativePath}
							id={`position-${parent.name}`}
							{...frontmatter}
							hidden={!showAll && i >= RECENT}
						>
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
