import React from "react"

import "../styling/tile.sass"

const Tile = ({ id, title, company, time, splash, image, onClick }) => (
	<button type="button" id={id} className="tile" onClick={onClick}>
		<img className="tile-image" src={image} alt="" loading="lazy" />
		<span className="tile-text">
			<span className="tile-title">{company || title}</span>
			{company && <span className="tile-role">{title}</span>}
			<span className="tile-splash">{splash}</span>
		</span>
		{time && <span className="tile-time">{time}</span>}
	</button>
)

export default Tile
