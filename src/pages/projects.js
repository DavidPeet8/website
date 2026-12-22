import React from "react"
import { graphql } from "gatsby"

import Nav from "../components/nav"
import PageHead from "../components/pageHead"
import TileList from "../components/tileList"

import "../styling/index.sass"

const ProjectsPage = ({ data }) => (
	<>
		<Nav />
		<main className="content">
			<h1 className="page-title">Projects</h1>
			<TileList entries={data.allMdx.nodes} type="project" />
		</main>
	</>
)

export const query = graphql`
	query {
		allMdx(
			filter: { frontmatter: { hidden: { ne: true }, type: { eq: "project" } } }
			sort: { frontmatter: { index: DESC } }
		) {
			nodes {
				...TileListEntry
			}
		}
	}
`

export const Head = () => (
	<PageHead
		title="Projects - David Peet"
		description="Software projects by David Peet, from memory tooling to a Terraria clone."
		path="/projects/"
	/>
)

export default ProjectsPage
