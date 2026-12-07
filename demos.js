// ZetaQ lab demo list. One entry per demo; files live in items/<slug>/index.html.
// hidden: true keeps an entry off the launcher (e.g. a demo still being built).
window.ZQ_GROUPS = [
  { id: 'lessons', name: 'Interactive Lesson' },
  { id: 'biology', name: 'Biology Lab' },
  { id: 'physics', name: 'Physics Lab' },
  { id: 'chemistry', name: 'Chemistry Lab' },
  { id: 'history', name: 'History World' }
];
window.ZQ_DEMOS = [
  { slug: 'sound-lesson', group: 'lessons', title: 'How Sound Travels', chip: 'Adaptive · Voiced · 3D' },

  { slug: 'microscope', group: 'biology', title: 'Virtual Microscope', chip: 'Class 8 · Science' },

  { slug: 'optics-lab', group: 'physics', title: 'Optics Lab', chip: 'Physics · 3D' },

  { slug: 'separation-lab', group: 'chemistry', title: 'Mixtures and Separation Lab', chip: 'Class 9 · Science' },

  { slug: 'harappa', group: 'history', title: 'Harappa Explorer · Time Travel', chip: 'Class 6 · History' }
];
