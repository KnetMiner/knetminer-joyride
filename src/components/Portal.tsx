import * as React from 'react';
import { createPortal } from 'react-dom';

import { canUseDOM } from '~/modules/dom';

interface Props {
  children: React.ReactElement;
  id: string;
}

export default class JoyridePortal extends React.Component<Props> {
  node: HTMLElement | null = null;

  componentDidMount() {
    const { id } = this.props;

    if (!canUseDOM()) {
      return;
    }

    this.node = document.createElement('div');
    this.node.id = id;

    document.body.appendChild(this.node);
    this.forceUpdate();
  }

  componentWillUnmount() {
    if (!canUseDOM() || !this.node) {
      return;
    }

    if (this.node.parentNode === document.body) {
      document.body.removeChild(this.node);
      this.node = null;
    }
  }

  render() {
    if (!canUseDOM() || !this.node) {
      return null;
    }

    const { children } = this.props;

    return createPortal(children, this.node);
  }
}
