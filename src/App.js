import React, { Component } from "react";
import SideMenu from "./components/SideMenu";
import "./App.css";
import MusicMenu from "./components/MusicMenu";

class App extends Component {
	constructor(props) {
		super(props);
		this.state = {
			currentScreen: "menu",
			selectedIndex: 0,
			menuItems: ["Coverflow", "Music", "Games", "Settings"],
			isRotating: false,
			lastAngle: null,
		};
	}

	getAngle = (e, wheel) => {
		const rect = wheel.getBoundingClientRect();
		const x = e.clientX - (rect.left + rect.width / 2);
		const y = e.clientY - (rect.top + rect.height / 2);
		const angle = (Math.atan2(y, x) * 180) / Math.PI;
		return angle;
	};

	startRotation = (e) => {
		const wheel = e.currentTarget;
		const angle = this.getAngle(e, wheel);
		this.setState({ isRotating: true, lastAngle: angle });
	};

	rotate = (e) => {
		if (!this.state.isRotating) return;
		const wheel = e.currentTarget;
		const angle = this.getAngle(e, wheel);
		const diff = angle - this.state.lastAngle;

		if (Math.abs(diff) > 15) {
			if (diff > 0) {
				this.handleRotation("clockwise");
			} else {
				this.handleRotation("anticlockwise");
			}
			this.setState({ lastAngle: angle });
		}
	};

	stopRotation = () => {
		this.setState({ isRotating: false, lastAngle: null });
	};

	handleRotation = (direction) => {
		this.setState((prev) => {
			let idx = prev.selectedIndex;
			if (direction === "clockwise") {
				idx = (idx + 1) % prev.menuItems.length;
			} else {
				idx = (idx - 1 + prev.menuItems.length) % prev.menuItems.length;
			}
			return { selectedIndex: idx };
		});
	};

	handleOk = () => {
		const selectedItem = this.state.menuItems[this.state.selectedIndex];
		this.setState({ currentScreen: selectedItem.toLowerCase() });
	};

	handleMenu = () => {
		this.setState({ currentScreen: "menu" });
	};

	renderScreen = () => {
		const { currentScreen } = this.state;
		if (currentScreen === "menu")
			return (
				<SideMenu
					menuItems={this.state.menuItems}
					selectedIndex={this.state.selectedIndex}
				/>
			);
		if (currentScreen === "coverflow")
			return <div id="coverflow">Coverflow</div>;
		if (currentScreen === "music") return <MusicMenu />;
		if (currentScreen === "games") return <div id="games">Games</div>;
		if (currentScreen === "settings")
			return <div id="settings">Settings</div>;
	};

	render() {
		return (
			<div className="ipod-body">
				<div className="ipod-screen">
					<h2>iPod.js</h2>
					{this.renderScreen()}
				</div>

				<div
					className="ipod-wheel"
					onMouseDown={this.startRotation}
					onMouseMove={this.rotate}
					onMouseUp={this.stopRotation}
					onMouseLeave={this.stopRotation}
				>
					<div
						id="menu-button"
						className="button menu-btn"
						onClick={this.handleMenu}
					>
						MENU
					</div>
					<div className="button left-btn">◀</div>
					<div className="button right-btn">▶</div>
					<div className="button play-btn">⏵</div>
					<div
						id="ok-button"
						className="button ok-btn"
						onClick={this.handleOk}
					>
						OK
					</div>
				</div>
				<MusicMenu />
			</div>
		);
	}
}

export default App;
