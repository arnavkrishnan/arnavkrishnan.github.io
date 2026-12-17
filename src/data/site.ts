// The site tree. The top menu, hub pages, breadcrumbs and ←/→ links all come from here.
// To add a page: create it under src/pages, then add it to the right section below.

// noPage: a grouping with no page of its own (it only appears in menus and breadcrumbs).
export type Page = { title: string; href: string; noPage?: boolean; sections?: Section[] };
export type Section = { label: string; items: Page[] };

const roboticsI: Page = {
  title: 'Robotics I',
  href: '/robotics/i',
  sections: [
    {
      label: 'Projects',
      items: [
        { title: 'Test Board', href: '/robotics/i/test-board' },
        { title: 'Minibot', href: '/robotics/i/minibot' },
      ],
    },
    {
      label: 'Certifications',
      items: [
        { title: 'OSHA - 10 Hour General Industry', href: '/robotics/i/osha-10' },
        { title: 'NC3 Introduction to Mechatronics', href: '/robotics/i/nc3-mechatronics' },
        { title: 'Onshape', href: '/robotics/i/onshape' },
      ],
    },
  ],
};

const roboticsII: Page = {
  title: 'Robotics II',
  href: '/robotics/ii',
  sections: [
    {
      label: 'Quarters',
      items: [
        { title: 'Quarter 1: Rotations', href: '/robotics/ii/q1' },
        { title: 'Quarter 2', href: '/robotics/ii/q2' },
      ],
    },
  ],
};

export const site: Page[] = [
  {
    title: 'Robotics',
    href: '/robotics',
    noPage: true,
    sections: [{ label: 'Courses', items: [roboticsI, roboticsII] }],
  },
  {
    title: 'ADEN',
    href: '/aden',
    sections: [
      {
        label: 'Projects',
        items: [
          { title: 'Expression Evaluator', href: '/aden/expression-evaluator' },
          { title: 'Elevator', href: '/aden/elevator' },
          { title: 'Huffman Compression', href: '/aden/huffman-compression' },
          { title: 'Hashes', href: '/aden/hashes' },
          { title: 'RSLK', href: '/aden/rslk' },
        ],
      },
    ],
  },
];

// Where a page sits: the chain of pages from the top down to it, and the
// section it belongs to (for ←/→).
export function locate(path: string) {
  const walk = (pages: Page[], trail: Page[], section?: Section): { trail: Page[]; section?: Section } | undefined => {
    for (const p of pages) {
      if (p.href === path) return { trail: [...trail, p], section };
      for (const s of p.sections ?? []) {
        const found = walk(s.items, [...trail, p], s);
        if (found) return found;
      }
    }
  };
  return walk(site, []);
}

export const findPage = (path: string) => locate(path)!.trail.at(-1)!;

// Weekly reflections exported from Google Docs: a PDF plus an HTML copy.
export const reflection = (name: string) => ({
  pdfHref: `/documents/reflections/pdf/${encodeURIComponent(name)}.pdf`,
  htmlHref: `/documents/reflections/html/${encodeURIComponent(name)}.html`,
});

// ADEN design documents and analyses: PDF plus an HTML export in its own folder.
export const adenDoc = (pdf: string, html: string) => ({
  pdfHref: `/documents/ADEN_docs/pdf/${encodeURIComponent(pdf)}.pdf`,
  htmlHref: `/documents/ADEN_docs/html/${html}`,
});
