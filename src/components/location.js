import React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faLocationDot } from "@fortawesome/free-solid-svg-icons"

const Location = ({ children }) => (
	<p className="meta">
		<FontAwesomeIcon icon={faLocationDot} /> {children}
	</p>
)

export default Location
