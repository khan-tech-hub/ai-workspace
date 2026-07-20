import { createElement, type ReactNode } from 'react';

export interface PanelProps {
  title: string;
  children: ReactNode;
}

export const Panel = ({ title, children }: PanelProps) =>
  createElement(
    'section',
    { style: { border: '1px solid #d0d7de', borderRadius: '8px', padding: '1rem' } },
    createElement('h2', { style: { marginTop: 0 } }, title),
    children,
  );
