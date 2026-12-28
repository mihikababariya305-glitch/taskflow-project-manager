import { getRelativeDateISO } from '../utils/dateUtils'

function minutesAgoISO(minutes) {
  return new Date(Date.now() - minutes * 60 * 1000).toISOString()
}

export function createSeedData() {
  const projects = [
    {
      id: 'proj-web',
      name: 'Web Platform Redesign',
      description: 'Core frontend UI refresh, responsive layouts, and accessibility upgrades.',
      color: '#2D6A4F',
      createdAt: minutesAgoISO(60 * 24 * 12),
    },
    {
      id: 'proj-api',
      name: 'REST API & Auth',
      description: 'Authentication endpoints, input validation, and API performance tuning.',
      color: '#2563EB',
      createdAt: minutesAgoISO(60 * 24 * 9),
    },
    {
      id: 'proj-mobile',
      name: 'Mobile UX Polish',
      description: 'Touch ergonomics, breakpoint testing, and Lighthouse Core Web Vitals.',
      color: '#B45309',
      createdAt: minutesAgoISO(60 * 24 * 6),
    },
  ]

  const tasks = [
    {
      id: 'task-101',
      projectId: 'proj-web',
      title: 'Build mobile-first responsive navbar',
      description:
        'Implement adaptive breakpoints for mobile (<768px), tablet (768px–1023px), and desktop (>=1024px) with keyboard focus rings.',
      status: 'done',
      priority: 'high',
      assignee: 'Mihika Babariya',
      dueDate: getRelativeDateISO(-3),
      tags: ['UI', 'CSS', 'Responsive'],
      subtasks: [
        { id: 'st-101-1', text: 'Create mobile vertical menu layout', done: true },
        { id: 'st-101-2', text: 'Add tablet 2-row flex alignment', done: true },
        { id: 'st-101-3', text: 'Verify focus-visible keyboard navigation', done: true },
      ],
      createdAt: minutesAgoISO(60 * 24 * 5),
      updatedAt: minutesAgoISO(60 * 20),
    },
    {
      id: 'task-102',
      projectId: 'proj-web',
      title: 'Design reusable Kanban card interactions',
      description:
        'Add drag-and-drop state indicators, quick status menu for touch devices, and clean priority badges.',
      status: 'in-progress',
      priority: 'high',
      assignee: 'Mihika Babariya',
      dueDate: getRelativeDateISO(0),
      tags: ['React', 'UI'],
      subtasks: [
        { id: 'st-102-1', text: 'Wire native HTML5 drag events', done: true },
        { id: 'st-102-2', text: 'Highlight target lane on drag over', done: true },
        { id: 'st-102-3', text: 'Add move-to-column action menu', done: false },
      ],
      createdAt: minutesAgoISO(60 * 24 * 3),
      updatedAt: minutesAgoISO(45),
    },
    {
      id: 'task-103',
      projectId: 'proj-web',
      title: 'Add dark mode color token audit',
      description:
        'Review WCAG AA contrast ratios across buttons, badges, inputs, and muted captions for both light and dark themes.',
      status: 'in-review',
      priority: 'medium',
      assignee: 'Aarav Patel',
      dueDate: getRelativeDateISO(2),
      tags: ['Accessibility', 'CSS'],
      subtasks: [
        { id: 'st-103-1', text: 'Check text contrast on muted surfaces', done: true },
        { id: 'st-103-2', text: 'Persist user preference in localStorage', done: true },
      ],
      createdAt: minutesAgoISO(60 * 24 * 2),
      updatedAt: minutesAgoISO(120),
    },
    {
      id: 'task-104',
      projectId: 'proj-web',
      title: 'Write semantic HTML and SEO metadata',
      description:
        'Ensure single H1 per page, descriptive meta description, Open Graph title, and proper landmark tags.',
      status: 'todo',
      priority: 'low',
      assignee: 'Riya Shah',
      dueDate: getRelativeDateISO(5),
      tags: ['SEO', 'HTML'],
      subtasks: [
        { id: 'st-104-1', text: 'Add meta description & theme-color', done: false },
        { id: 'st-104-2', text: 'Validate heading hierarchy', done: false },
      ],
      createdAt: minutesAgoISO(60 * 24),
      updatedAt: minutesAgoISO(60 * 24),
    },
    {
      id: 'task-105',
      projectId: 'proj-api',
      title: 'Fix token refresh race condition',
      description:
        'Deduplicate concurrent refresh requests so expired sessions never log users out mid-action.',
      status: 'in-progress',
      priority: 'urgent',
      assignee: 'Dev Mehta',
      dueDate: getRelativeDateISO(-1),
      tags: ['Auth', 'Bugfix'],
      subtasks: [
        { id: 'st-105-1', text: 'Reproduce with simultaneous fetch calls', done: true },
        { id: 'st-105-2', text: 'Queue retries behind single refresh promise', done: false },
      ],
      createdAt: minutesAgoISO(60 * 24 * 4),
      updatedAt: minutesAgoISO(180),
    },
    {
      id: 'task-106',
      projectId: 'proj-api',
      title: 'Document REST endpoints with examples',
      description:
        'Add clear request/response schemas and status codes for tasks, projects, and activity endpoints.',
      status: 'todo',
      priority: 'medium',
      assignee: 'Aarav Patel',
      dueDate: getRelativeDateISO(3),
      tags: ['Docs', 'API'],
      subtasks: [
        { id: 'st-106-1', text: 'Outline CRUD error payloads', done: false },
        { id: 'st-106-2', text: 'Include curl & fetch snippets', done: false },
      ],
      createdAt: minutesAgoISO(60 * 16),
      updatedAt: minutesAgoISO(60 * 16),
    },
    {
      id: 'task-107',
      projectId: 'proj-api',
      title: 'Validate CSV & JSON export output',
      description:
        'Escape commas, quotes, and newlines safely when exporting task reports for spreadsheet apps.',
      status: 'done',
      priority: 'medium',
      assignee: 'Mihika Babariya',
      dueDate: getRelativeDateISO(-2),
      tags: ['Data', 'JavaScript'],
      subtasks: [
        { id: 'st-107-1', text: 'Handle quoted commas in descriptions', done: true },
        { id: 'st-107-2', text: 'Test export open in Excel & Sheets', done: true },
      ],
      createdAt: minutesAgoISO(60 * 24 * 4),
      updatedAt: minutesAgoISO(60 * 10),
    },
    {
      id: 'task-108',
      projectId: 'proj-mobile',
      title: 'Optimize touch targets on drawer menu',
      description:
        'Make sure sidebar controls, filter selects, and card buttons meet a comfortable 36px–44px tap area.',
      status: 'in-review',
      priority: 'high',
      assignee: 'Riya Shah',
      dueDate: getRelativeDateISO(1),
      tags: ['Mobile', 'UX'],
      subtasks: [
        { id: 'st-108-1', text: 'Verify 360px viewport scrolling', done: true },
        { id: 'st-108-2', text: 'Add snap scrolling to Kanban lanes', done: true },
      ],
      createdAt: minutesAgoISO(60 * 24 * 2),
      updatedAt: minutesAgoISO(90),
    },
    {
      id: 'task-109',
      projectId: 'proj-mobile',
      title: 'Audit bundle size & font loading',
      description:
        'Preconnect Google Fonts and avoid unused CSS frameworks to keep initial page load fast.',
      status: 'todo',
      priority: 'low',
      assignee: 'Dev Mehta',
      dueDate: getRelativeDateISO(7),
      tags: ['Performance'],
      subtasks: [
        { id: 'st-109-1', text: 'Run Vite production build inspection', done: false },
      ],
      createdAt: minutesAgoISO(60 * 8),
      updatedAt: minutesAgoISO(60 * 8),
    },
  ]

  const activities = [
    {
      id: 'act-1',
      type: 'updated',
      message: 'Updated subtasks on',
      targetTitle: 'Design reusable Kanban card interactions',
      projectId: 'proj-web',
      timestamp: minutesAgoISO(45),
    },
    {
      id: 'act-2',
      type: 'moved',
      message: 'Moved to In Review:',
      targetTitle: 'Optimize touch targets on drawer menu',
      projectId: 'proj-mobile',
      timestamp: minutesAgoISO(90),
    },
    {
      id: 'act-3',
      type: 'moved',
      message: 'Moved to In Review:',
      targetTitle: 'Add dark mode color token audit',
      projectId: 'proj-web',
      timestamp: minutesAgoISO(120),
    },
    {
      id: 'act-4',
      type: 'completed',
      message: 'Completed task:',
      targetTitle: 'Validate CSV & JSON export output',
      projectId: 'proj-api',
      timestamp: minutesAgoISO(60 * 10),
    },
    {
      id: 'act-5',
      type: 'completed',
      message: 'Completed task:',
      targetTitle: 'Build mobile-first responsive navbar',
      projectId: 'proj-web',
      timestamp: minutesAgoISO(60 * 20),
    },
    {
      id: 'act-6',
      type: 'created',
      message: 'Created task:',
      targetTitle: 'Write semantic HTML and SEO metadata',
      projectId: 'proj-web',
      timestamp: minutesAgoISO(60 * 24),
    },
  ]

  return { projects, tasks, activities }
}
