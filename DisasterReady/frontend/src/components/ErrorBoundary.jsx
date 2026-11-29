import { Component } from 'react';

/**
 * Catches a crash while drawing a page and shows a readable message instead of a blank screen.
 * The technical detail is shown so it can be copied into a bug report.
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('DisasterReady crashed while drawing a page:', error, info?.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" style={{ maxWidth: 640, margin: '48px auto', padding: 24, fontFamily: 'system-ui, sans-serif', background: '#FFF7E9', border: '3px solid #344054', borderRadius: 24 }}>
        <h1 style={{ marginTop: 0 }}>Something went wrong on this page</h1>
        <p>Please reload the page. If it keeps happening, copy the message below and report it.</p>
        <p style={{ marginTop: 16 }}>
          <a href="/" style={{ marginRight: 16 }}>Go to the home page</a>
          <button type="button" onClick={() => window.location.reload()}>Reload</button>
        </p>
        <pre style={{ whiteSpace: 'pre-wrap', background: '#fff', padding: 12, borderRadius: 12, fontSize: 13 }}>{String(this.state.error?.stack || this.state.error)}</pre>
        <p style={{ fontSize: 14 }}>In an emergency call <strong>112</strong>. This site is for learning only.</p>
      </div>
    );
  }
}