export type AppConfigCategoryId =
  | 'data-display'
  | 'forms-inputs'
  | 'navigation'
  | 'overlays'
  | 'feedback-status'
  | 'layout-utilities'

export type AppConfigDemoItem = {
  id: string
  label: string
}

export type AppConfigCategory = {
  id: AppConfigCategoryId
  title: string
  description: string
  items: AppConfigDemoItem[]
}

export const APP_CONFIG_CATEGORIES: AppConfigCategory[] = [
  {
    id: 'data-display',
    title: 'Data display',
    description: 'Surface structured content, metadata, and tables.',
    items: [
      { id: 'avatar', label: 'Avatar' },
      { id: 'badge', label: 'Badge' },
      { id: 'card', label: 'Card' },
      { id: 'table', label: 'Table' },
      { id: 'separator', label: 'Separator' },
      { id: 'skeleton', label: 'Skeleton' },
    ],
  },
  {
    id: 'forms-inputs',
    title: 'Forms & inputs',
    description: 'Capture user input with different controls and validation states.',
    items: [
      { id: 'button', label: 'Button' },
      { id: 'input', label: 'Input' },
      { id: 'textarea', label: 'Textarea' },
      { id: 'label', label: 'Label' },
      { id: 'select', label: 'Select' },
      { id: 'checkbox', label: 'Checkbox' },
      { id: 'radio-group', label: 'Radio group' },
      { id: 'switch', label: 'Switch' },
      { id: 'slider', label: 'Slider' },
      { id: 'form', label: 'Form' },
      { id: 'calendar', label: 'Calendar' },
    ],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    description: 'Guide users across views and content sections.',
    items: [
      { id: 'breadcrumb', label: 'Breadcrumb' },
      { id: 'pagination', label: 'Pagination' },
      { id: 'tabs', label: 'Tabs' },
      { id: 'command', label: 'Command' },
      { id: 'dropdown-menu', label: 'Dropdown menu' },
    ],
  },
  {
    id: 'overlays',
    title: 'Overlays',
    description: 'Dialogs, sheets, and contextual floating surfaces.',
    items: [
      { id: 'dialog', label: 'Dialog' },
      { id: 'alert-dialog', label: 'Alert dialog' },
      { id: 'sheet', label: 'Sheet' },
      { id: 'popover', label: 'Popover' },
      { id: 'hover-card', label: 'Hover card' },
      { id: 'tooltip', label: 'Tooltip' },
    ],
  },
  {
    id: 'feedback-status',
    title: 'Feedback & status',
    description: 'Communicate progress and state changes.',
    items: [
      { id: 'progress', label: 'Progress' },
      { id: 'accordion', label: 'Accordion' },
    ],
  },
  {
    id: 'layout-utilities',
    title: 'Layout & utilities',
    description: 'Support scroll handling, spacing, and grouped actions.',
    items: [
      { id: 'scroll-area', label: 'Scroll area' },
      { id: 'button-group', label: 'Button group (utility)' },
      { id: 'theme-toggle', label: 'Theme toggle' },
      { id: 'segmented-control', label: 'Segmented control' },
    ],
  },
]
