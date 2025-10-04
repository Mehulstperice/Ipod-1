import React from "react";

const Controls = ({ onOk, onMenu }) => {
	return (
		<div className="controls" data-wheel>
			<button onClick={onMenu}>Menu</button>
			<button id="ok-button" onClick={onOk}>
				OK
			</button>
		</div>
	);
};

export default Controls;
