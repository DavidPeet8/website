import React, { useState } from "react"
import { graphql } from "gatsby"

import Headshot from "../components/headshot"
import Modal from "../components/modal"
import Tile from "../components/tile"
import About from "./about.mdx"

import "../styling/index.sass"

// GraphQL only exposes raw MDX source, so the compiled components are imported via webpack instead
const mdxModules = require.context("./", true, /\.mdx$/)

const sections = [
	{ id: "open-source", type: "open-source", title: "Open Source" },
	{ id: "experience", type: "position", title: "Experience" },
	{ id: "projects", type: "project", title: "Projects" },
]

const IndexPage = ({ data }) => {
	const [openPath, setOpenPath] = useState(null)
	const Content = openPath && mdxModules(`./${openPath}`).default

	return (
		<main className="content">
			<Headshot />
			<div className="about">
				<About />
			</div>

			{sections.map(({ id, type, title }) => (
				<React.Fragment key={id}>
					<div id={id} className="section">
						<h2>{title}</h2>
					</div>
					{data.allMdx.nodes
						.filter(({ frontmatter }) => frontmatter.type === type)
						.map(({ frontmatter, parent }) => (
							<Tile
								key={parent.relativePath}
								id={`${type}-${parent.name}`}
								type={type}
								title={frontmatter.title}
								splash={frontmatter.splash}
								image={frontmatter.image.publicURL}
								onClick={() => setOpenPath(parent.relativePath)}
							/>
						))}
				</React.Fragment>
			))}

			{Content && (
				<Modal onClose={() => setOpenPath(null)}>
					<Content />
				</Modal>
			)}
		</main>
	)
}

export const query = graphql`
	query {
		allMdx(
			filter: { frontmatter: { hidden: { ne: true } } }
			sort: { frontmatter: { index: DESC } }
		) {
			nodes {
				frontmatter {
					title
					type
					splash
					image {
						publicURL
					}
				}
				parent {
					... on File {
						name
						relativePath
					}
				}
			}
		}
	}
`

const title = "David Peet - Software Developer"
const description = "Hi, I'm David - I'm a software engineer and this is my website! Come check out my development projects!"

export const Head = () => (
	<>
		<html lang="en" />
		<title>{title}</title>
		<meta name="description" content={description} />
		<meta name="author" content="David Peet" />
		<meta property="og:image" content="https://website.davidpeet.me/images/opengraph.png" />
		<meta property="og:type" content="website" />
		<meta property="og:url" content="https://website.davidpeet.me/" />
		<meta property="og:title" content={title} />
		<meta property="og:description" content={description} />
	</>
)

export default IndexPage
