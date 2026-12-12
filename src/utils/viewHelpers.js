export const VIEWS = {
  HOME: 'home',
  BLOG: 'blog',
  TANKFISH: 'tankfish',
  ABOUT: 'about',
  GALLERY: 'gallery',
};

export function isValidView(view) {
  return Object.values(VIEWS).includes(view);
}