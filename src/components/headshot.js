import React from "react"
import { StaticImage } from "gatsby-plugin-image"

import Location from "./location"

import "../styling/headshot.sass"

const Headshot = () => (
	<div className="headshot">
		<a href="https://github.com/DavidPeet8">
			<StaticImage src="../images/profile.webp" alt="David Peet" width={600} aspectRatio={7 / 8} loading="eager" />
		</a>
		<Location>New York City</Location>
	</div>
)

export default Headshot
