import React, { useState } from "react"
import { graphql } from "gatsby"

import Modal from "./modal"
import Tile from "./tile"

// GraphQL only exposes raw MDX source, so the compiled components are imported via webpack instead
const mdxModules = require.context("../pages", true, /\.mdx$/)

// Tiles of a single type that open their full content in a modal. Entries past `limit` start collapsed.
const TileList = ({ entries, type, limit = Infinity }) => {
	const [openPath, setOpenPath] = useState(null)
	const [expanded, setExpanded] = useState(false)

	const matching = entries.filter(({ frontmatter }) => frontmatter.type === type)
	const visible = expanded ? matching : matching.slice(0, limit)
	const Content = openPath && mdxModules(`./${openPath}`).default

	return (
		<>
			<div className={`tiles-${type}`}>
				{visible.map(({ frontmatter: { image, ...frontmatter }, parent }) => (
					<Tile
						{...frontmatter}
						key={parent.relativePath}
						id={`${type}-${parent.name}`}
						image={image}
						onClick={() => setOpenPath(parent.relativePath)}
					/>
				))}
			</div>

			{matching.length > limit && (
				<button type="button" className="tiles-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
					{expanded ? "Show less" : `Show ${matching.length - limit} more`}
				</button>
			)}

			{Content && (
				<Modal onClose={() => setOpenPath(null)}>
					<Content />
				</Modal>
			)}
		</>
	)
}

export const query = graphql`
	fragment TileListEntry on Mdx {
		frontmatter {
			title
			company
			time
			roles {
				title
				time
			}
			type
			splash
			image {
				publicURL
				childImageSharp {
					gatsbyImageData(width: 760, formats: [WEBP], placeholder: NONE)
				}
			}
		}
		parent {
			... on File {
				name
				relativePath
			}
		}
	}
`

export default TileList
