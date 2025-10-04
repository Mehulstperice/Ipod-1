import React from "react";

const SideMenu = ({ menuItems, selectedIndex }) => {
	return (
		<table id="side-menu">
			<tbody>
				{menuItems.map((item, index) => (
					<tr
						data-option={item.toLowerCase()}
						key={item}
						className={selectedIndex === index ? "active" : ""}
					>
						{item}
					</tr>
				))}
			</tbody>
		</table>
	);
};

export default SideMenu;
