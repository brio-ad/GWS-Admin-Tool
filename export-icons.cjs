const fs = require('fs');
const path = require('path');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const icons = require('lucide-react');

const names = [
  'ArrowRight','ArrowUpRight','Check','CheckCheck','ChevronDown','ChevronRight',
  'CircleArrowRight','Clock3','FileText','Globe2','History','LayoutGrid',
  'LifeBuoy','Mail','Menu','MoreHorizontal','Plus','Search','Settings2',
  'ShieldCheck','Users','Workflow','X','CalendarDays','PenLine','Undo2',
  'Contact','Download','Building2'
];

const out = path.join(__dirname, 'public', 'icons');
fs.mkdirSync(out, { recursive: true });
for (const name of names) {
  const Component = icons[name];
  if (!Component) throw new Error(`Missing lucide icon: ${name}`);
  const svg = renderToStaticMarkup(React.createElement(Component, {
    xmlns: 'http://www.w3.org/2000/svg',
    width: 24,
    height: 24,
    'aria-hidden': 'true'
  }));
  fs.writeFileSync(path.join(out, `${name}.svg`), svg + '\n');
}
fs.copyFileSync(path.join(__dirname, 'public', 'favicon.svg'), path.join(out, 'favicon.svg'));
fs.writeFileSync(path.join(out, 'README.txt'), 'Standalone SVG icons exported from the ACP Website design.\nLucide icons: https://lucide.dev/\n');
console.log(`Exported ${names.length + 1} SVG icons to ${out}`);
