export interface NavItem {
  href: string;
  label: string;
  bnLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/rag-day', label: 'Rag Day', bnLabel: 'র‍্যাগ ডে' },
  { href: '/after-party', label: 'After Party', bnLabel: 'আফটার পার্টি' },
  { href: '/students', label: 'Students', bnLabel: 'শিক্ষার্থী' },
  { href: '/sections', label: 'Sections', bnLabel: 'শাখাসমূহ' },
  { href: '/teachers', label: 'Teachers', bnLabel: 'শিক্ষকমণ্ডলী' },
  { href: '/stories', label: 'Stories', bnLabel: 'গল্প ও স্মৃতি' },
  { href: '/in-memoriam', label: 'In Memoriam', bnLabel: 'চিরস্মরণীয়' },
];