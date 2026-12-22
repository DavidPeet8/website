import React from "react"
import { getSrc, getSrcSet } from "gatsby-plugin-image"

import "../styling/tile.sass"

const Tile = ({ id, title, company, time, roles, splash, image, onClick }) => (
	<button type="button" id={id} className="tile" onClick={onClick}>
		<img
			className="tile-image"
			// SVG logos have no resized versions, so they use the original file
			src={getSrc(image) ?? image.publicURL}
			srcSet={getSrcSet(image)}
			sizes="(min-width: 920px) 500px, 100vw"
			alt=""
			loading="lazy"
		/>
		<span className="tile-text">
			<span className="tile-title">{company || title}</span>
			{company && !roles && <span className="tile-role">{title}</span>}
			<span className="tile-splash">{splash}</span>
			{roles?.map((role) => (
				<span key={role.title} className="tile-step">
					<span className="tile-role">{role.title}</span>
					<span className="tile-time">{role.time}</span>
				</span>
			))}
		</span>
		{time && <span className="tile-time">{time}</span>}
	</button>
)

export default Tile
