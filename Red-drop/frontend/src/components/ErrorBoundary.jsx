import { Component } from "react";

// Stops one broken page from blanking the whole site.
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate(prev) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section>
        <h2>Something went wrong</h2>
        <p className="sub">This page hit an error. If it keeps happening, the app may not be able to reach its server.</p>
        <button className="btn" onClick={() => window.location.reload()}>Reload</button>
      </section>
    );
  }
}