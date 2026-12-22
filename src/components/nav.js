import React from "react"
import { Link } from "gatsby"

import "../styling/nav.sass"

const Nav = () => (
	<header className="nav-bar">
		<nav className="nav">
			<Link to="/">David Peet</Link>
			<Link to="/#open-source">Open Source</Link>
			<Link to="/#experience">Experience</Link>
			<Link to="/projects/">Projects</Link>
			<a href="https://github.com/DavidPeet8">GitHub</a>
		</nav>
	</header>
)

export default Nav
