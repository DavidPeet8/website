import React from "react"
import { Link } from "gatsby"

import "../styling/index.sass"

const NotFoundPage = () => (
	<main className="content">
		<h1>Page not found</h1>
		<p>Sorry 😔 we couldn’t find what you were looking for.</p>
		<Link to="/">Go home</Link>
	</main>
)

export const Head = () => (
	<>
		<html lang="en" />
		<title>Page not found</title>
	</>
)

export default NotFoundPage
