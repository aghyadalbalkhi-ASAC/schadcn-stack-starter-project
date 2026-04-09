import { useState } from 'react'

import { useTheme } from '@/app/providers/theme-provider'
import { Badge } from '@/shared/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { Switch } from '@/shared/ui/switch'

import { APP_CONFIG_CATEGORIES } from '../config/component-categories'
import { AppConfigDemos } from './demos'
import { CategorySection } from './category-section'
import { ControlsPanel } from './controls-panel'
import { ThemeConfigSection } from './theme-config-section'

const TOKEN_PREVIEW = [
  { label: 'primary', className: 'bg-primary text-primary-foreground' },
  { label: 'muted', className: 'bg-muted text-muted-foreground' },
  { label: 'accent', className: 'bg-accent text-accent-foreground' },
  { label: 'destructive', className: 'bg-destructive text-destructive-foreground' },
  { label: 'card', className: 'bg-card text-card-foreground border border-border' },
]

export function AppConfigCatalog() {
  const { theme, setTheme } = useTheme()
  const [compact, setCompact] = useState(false)

  return (
    <div className="space-y-5 md:space-y-6">
      <ControlsPanel>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Theme</span>
          <Select value={theme} onValueChange={(value) => setTheme(value as typeof theme)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Compact density</span>
          <Switch checked={compact} onCheckedChange={setCompact} />
        </div>
      </ControlsPanel>

      <ThemeConfigSection />

      <div className="flex flex-wrap gap-2">
        {TOKEN_PREVIEW.map((token) => (
          <Badge key={token.label} className={token.className}>
            {token.label}
          </Badge>
        ))}
      </div>

      {APP_CONFIG_CATEGORIES.map((category) => (
        <CategorySection key={category.id} category={category}>
          <div className={compact ? 'text-sm' : ''}>
            <AppConfigDemos category={category} />
          </div>
        </CategorySection>
      ))}
    </div>
  )
}
