import React from "react"
import { graphql } from "gatsby"

import ItemList from "../components/itemlist"
import About from "../components/about"
import Headshot from "../components/headshot"
import Modal from "../components/modal"
import PageHead from "../components/pageHead"

import "../styling/index.sass"

// allMdx only exposes raw MDX source, so the compiled components are imported via webpack instead
const mdxModules = require.context("./", true, /\.mdx$/);

class IndexPage extends React.Component {
	constructor(props) {
		super(props);

		this.regModal = this.regModal.bind(this);
		this.showModal = this.showModal.bind(this);
		this.hideModal = this.hideModal.bind(this);

		this.content = {
			about: null,
			positions: [],
			projects: [],
			openSource: [],
		};

		for (let node of props.data.allMdx.nodes) {
			if (node.frontmatter.hidden) continue;
			const el = { ...node, Content: mdxModules("./" + node.parent.relativePath).default };
			switch (el.frontmatter.type) {
				case "about":
					this.content.about = el; break;
				case "position":
					this.content.positions.push(el); break;
				case "project":
					this.content.projects.push(el); break;
				case "open-source":
					this.content.openSource.push(el); break;
				default:
					throw Error("ERROR - could not match type.");
			}
		}
	}

	regModal(modal) {
		this.modalHandlers = { ...modal };
	}

	showModal(content) {
		this.modalHandlers.show(content);
	}

	hideModal() {
		this.modalHandlers.hide();
	}

	render() {
		return (
			<section className="page" role="button" tabIndex={-1} onClick={this.hideModal} onKeyDown={this.hideModal}>
				<div className="content">
					<div className="intro">
						<Headshot />
						<About el={this.content.about} />
					</div>

					<div id="open-source" className="open-source-intro">
						<h1 className="markdown">Open Source</h1>
						<p className="markdown"></p>
					</div>
					<ItemList elementlist={this.content.openSource} setModal={this.showModal} />

					<div id="experience" className="experience-intro">
						<h1 className="markdown">Experience</h1>
						<p className="markdown"></p>
					</div>
					<ItemList elementlist={this.content.positions} setModal={this.showModal} />

					<div id="projects" className="projects-intro">
						<h1 className="markdown">Projects</h1>
						<p className="markdown"></p>
					</div>
					<ItemList elementlist={this.content.projects} setModal={this.showModal} />
				</div>
				<div className="spacer"></div>
				<Modal register={this.regModal} />
			</section>
		);
	}
}

export const query = graphql`
	query WorkQuery {
		allMdx(sort: {frontmatter: {index: DESC}}) {
			nodes {
				frontmatter {
					company
					title
					type
					index
					hidden
					splash
					time
				}
				parent {
					... on File {
						relativePath
					}
				}
			}
    	}
	}
`

export const Head = () => <PageHead />

export default IndexPage
