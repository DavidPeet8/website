import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSquareGithub } from "@fortawesome/free-brands-svg-icons"

import Link from "./link"

import "../styling/gitlink.sass"

const GitLink = ({ url }) => (
	<Link className="github-link" href={url}>
		<FontAwesomeIcon icon={faSquareGithub} />
		GitHub
	</Link>
)

export default GitLink
