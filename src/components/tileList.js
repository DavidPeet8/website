import React, { useState } from "react"

import Modal from "./modal"
import Tile from "./tile"
import { getContent } from "../utils/entries"

// Tiles of a single type that open their full content in a modal
const TileList = ({ entries, type }) => {
	const [openPath, setOpenPath] = useState(null)
	const Content = openPath && getContent(openPath)

	return (
		<>
			<div className={`tiles-${type}`}>
				{entries
					.filter(({ frontmatter }) => frontmatter.type === type)
					.map(({ frontmatter, parent }) => (
						<Tile
							key={parent.relativePath}
							id={`${type}-${parent.name}`}
							{...frontmatter}
							onClick={() => setOpenPath(parent.relativePath)}
						/>
					))}
			</div>

			{Content && (
				<Modal onClose={() => setOpenPath(null)}>
					<Content />
				</Modal>
			)}
		</>
	)
}

export default TileList
