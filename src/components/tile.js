import React from "react"

import "../styling/tile.sass"

const Tile = ({ id, type, title, splash, image, onClick }) => (
	<button type="button" id={id} className={`tile tile-${type}`} style={{ "--tile-image": `url("${image}")` }} onClick={onClick}>
		<span className="tile-body">
			<span className="tile-title">{title}</span>
			{splash}
		</span>
	</button>
)

export default Tile
