import React, { useEffect, useState } from "react"
import { StaticImage } from "gatsby-plugin-image"

import "../styling/headshot.sass"

const captions = [
	"It works on my machine ¯\\_(ツ)_/¯",
	"I � Unicode",
	"I Google better than your average bear",
	"Code goes brrrrr",
]

const Headshot = () => {
	const [caption, setCaption] = useState(captions[0])

	// Randomize after mount, otherwise the prerendered HTML won't match the client and hydration fails
	useEffect(() => {
		setCaption(captions[Math.floor(Math.random() * captions.length)])
	}, [])

	return (
		<figure className="headshot">
			<a href="https://github.com/DavidPeet8">
				<StaticImage src="../images/profile.webp" alt="David Peet" width={600} aspectRatio={7 / 8} loading="eager" />
			</a>
			<figcaption>{caption}</figcaption>
		</figure>
	)
}

export default Headshot
