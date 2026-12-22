import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSquareGithub } from "@fortawesome/free-brands-svg-icons"

import "../styling/gitlink.sass"

const GitLink = ({ url }) => (
	<a className="github-link" href={url}>
		<FontAwesomeIcon icon={faSquareGithub} />
		GitHub
	</a>
)

export default GitLink
