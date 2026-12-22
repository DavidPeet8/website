import React from "react"
import { StaticImage } from "gatsby-plugin-image"

import "../styling/headshot.sass"

const Headshot = () => (
	<a className="headshot" href="https://github.com/DavidPeet8">
		<StaticImage src="../images/profile.webp" alt="David Peet" width={600} aspectRatio={7 / 8} loading="eager" />
	</a>
)

export default Headshot
