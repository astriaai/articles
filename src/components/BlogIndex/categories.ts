// Tabs shown on the blog index. Keep in sync with blog/tags.yml:
// each tag gets a tab, and `to` must match the tag's permalink under /tags/.
export type BlogCategory = {
  label: string;
  to: string;
};

export const blogCategories: BlogCategory[] = [
  {label: 'All articles', to: '/'},
  {label: 'Prompts', to: '/tags/prompts/'},
  {label: 'Models', to: '/tags/models/'},
  {label: 'Comparisons', to: '/tags/comparisons/'},
  {label: 'Photoshop', to: '/tags/photoshop/'},
  {label: 'Course', to: '/tags/course/'},
  {label: 'FAQ', to: '/tags/faq/'},
  {label: 'Guides', to: '/tags/guides/'},
  {label: 'Features', to: '/tags/features/'},
  {label: 'Packshots', to: '/tags/packshots/'},
  {label: 'Economics', to: '/tags/economics/'},
  {label: 'Photoshop', to: '/tags/photoshop/'},
  {label: 'Engineering', to: '/tags/engineering/'},
];
