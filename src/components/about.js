import React from "react"

import "../styling/about.sass"

const About = ({ el }) => {
	const Content = el.Content;
	return (
		<div className="about">
			<Content />
		</div>
	);
}

export default About;
