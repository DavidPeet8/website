import React from "react"
import { graphql } from "gatsby"

import Experience from "../components/experience"
import Headshot from "../components/headshot"
import Nav from "../components/nav"
import PageHead from "../components/pageHead"
import TileList from "../components/tileList"
import About from "../content/about.mdx"
import { structuredData } from "../utils/structuredData"

import "../styling/index.sass"

const IndexPage = ({ data }) => (
	<>
		<Nav />
		<main className="content">
			<div className="hero">
				<div className="about">
					<About />
				</div>
				<Headshot />
			</div>

			<section id="open-source" className="section">
				<h2>Open Source</h2>
				<TileList entries={data.allMdx.nodes} type="open-source" />
			</section>

			<section id="experience" className="section">
				<h2>Experience</h2>
				<Experience entries={data.allMdx.nodes} />
			</section>
		</main>
	</>
)

export const query = graphql`
	query {
		allMdx(
			filter: { frontmatter: { hidden: { ne: true }, type: { in: ["open-source", "position"] } } }
			sort: { frontmatter: { index: DESC } }
		) {
			nodes {
				...Entry
			}
		}
	}
`

export const Head = () => (
	<PageHead
		title="David Peet - Senior Software Engineer at Uber"
		description="David Peet is a senior software engineer on Uber's Internet Traffic team in New York City, working on edge networking. See his experience, projects and Envoy contributions."
		path="/"
	>
		<script type="application/ld+json">{JSON.stringify(structuredData)}</script>
	</PageHead>
)

export default IndexPage
