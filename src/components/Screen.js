import React from 'react';
import './css/screen.css';

class Screen extends React.Component {
  render() {
    const { activeScreen } = this.props;

    if (!activeScreen) return null;

    return (
      <div id={activeScreen}>
        {activeScreen} screen
      </div>
    );
  }
}

export default Screen;
