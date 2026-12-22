import React, { useEffect, useRef } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faXmark } from "@fortawesome/free-solid-svg-icons"

import "../styling/modal.sass"

const Modal = ({ onClose, children }) => {
	const dialog = useRef(null)
	const close = () => dialog.current.close()

	useEffect(() => dialog.current.showModal(), [])

	// The body fills the dialog, so a click landing on the dialog itself came from the backdrop
	return (
		<dialog ref={dialog} className="modal" onClose={onClose} onClick={(e) => e.target === dialog.current && close()}>
			<div className="modal-body prose">
				<button type="button" className="modal-close" aria-label="Close" onClick={close}>
					<FontAwesomeIcon icon={faXmark} />
				</button>
				{children}
			</div>
		</dialog>
	)
}

export default Modal
