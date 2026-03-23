import fs from 'fs';
import path from 'path';

import SecondSectionClient from './SecondSectionClient';

type ServerImage = {
  src: string; // data URL
  badgeLabel: string;
  badgeColor: string;
  badgeIcon: 'color' | 'typography' | 'iconography' | 'grid';
};

function toDataUrlPng(filePath: string) {
  const abs = path.resolve(process.cwd(), filePath);
  const buf = fs.readFileSync(abs);
  return `data:image/png;base64,${buf.toString('base64')}`;
}

export default function SecondSectionServer() {
  const images: ServerImage[] = [
    {
      src: toDataUrlPng('src/assets/1-color-dark'),
      badgeLabel: 'Color',
      badgeColor: '#2fbf6b', // green
      badgeIcon: 'color',
    },
    {
      src: toDataUrlPng('src/assets/2-typography-dark'),
      badgeLabel: 'Typography',
      badgeColor: '#8a5cff', // purple
      badgeIcon: 'typography',
    },
    {
      src: toDataUrlPng('src/assets/3-iconography-dark'),
      badgeLabel: 'Iconography',
      badgeColor: '#ff9f1c', // orange
      badgeIcon: 'iconography',
    },
    {
      src: toDataUrlPng('src/assets/4-grid-dark'),
      badgeLabel: 'Grid',
      badgeColor: '#1b1f26', // black-ish
      badgeIcon: 'grid',
    },
  ];

  return <SecondSectionClient images={images} />;
}

