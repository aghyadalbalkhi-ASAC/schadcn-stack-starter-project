import { useMemo, useState } from 'react'

import type { AppConfigCategory } from '../../config/component-categories'
import { DemoFrame } from '../demo-frame'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/shared/ui/accordion'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { ButtonGroup } from '@/shared/ui/button-group'
import { Calendar } from '@/shared/ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'
import { Checkbox } from '@/shared/ui/checkbox'
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from '@/shared/ui/command'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import {
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/ui/form'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/shared/ui/hover-card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/shared/ui/pagination'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'
import { Progress } from '@/shared/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group'
import { ScrollArea } from '@/shared/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select'
import { Separator } from '@/shared/ui/separator'
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/shared/ui/sheet'
import { Skeleton } from '@/shared/ui/skeleton'
import { Slider } from '@/shared/ui/slider'
import { Switch } from '@/shared/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { Textarea } from '@/shared/ui/textarea'
import { ThemeToggle } from '@/shared/ui/theme-toggle'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/shared/ui/tooltip'
import { Breadcrumb } from '@/shared/ui/breadcrumb'
import {
  SegmentedControl,
  type SegmentedControlAccent,
  type SegmentOption,
} from '@/shared/ui/segmented-control'

function DataDisplayDemos() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DemoFrame title="Avatar" description="Image, fallback initials, and shape behavior.">
        <div className="flex items-center gap-3">
          <Avatar className="size-12">
            <AvatarImage src="https://i.pravatar.cc/80?img=8" alt="Olivia" />
            <AvatarFallback>OM</AvatarFallback>
          </Avatar>
          <Avatar className="size-12">
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
        </div>
      </DemoFrame>

      <DemoFrame title="Badge" description="Status and metadata chips.">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </DemoFrame>

      <DemoFrame title="Card" description="Container hierarchy with heading and body.">
        <Card className="max-w-sm py-0">
          <CardHeader className="border-b py-3">
            <CardTitle className="text-base">Order #1243</CardTitle>
          </CardHeader>
          <CardContent className="py-3 text-sm">
            Last updated 2 minutes ago. Card uses themed surface, border and typography.
          </CardContent>
        </Card>
      </DemoFrame>

      <DemoFrame title="Table" description="Tabular data display with headers.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Backup job</TableCell>
              <TableCell>Running</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Sync process</TableCell>
              <TableCell>Queued</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </DemoFrame>

      <DemoFrame title="Separator" description="Visual section divider.">
        <div className="space-y-2 text-sm">
          <p>Top content</p>
          <Separator />
          <p>Bottom content</p>
        </div>
      </DemoFrame>

      <DemoFrame title="Skeleton" description="Loading placeholder blocks.">
        <div className="space-y-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-8 w-full" />
        </div>
      </DemoFrame>
    </div>
  )
}

function FormsInputsDemos() {
  const [buttonVariant, setButtonVariant] = useState<
    'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  >('default')
  const [buttonSize, setButtonSize] = useState<'default' | 'sm' | 'lg'>('default')
  const [buttonDisabled, setButtonDisabled] = useState(false)
  const [switchOn, setSwitchOn] = useState(true)
  const [sliderValue, setSliderValue] = useState([35])
  const [radioValue, setRadioValue] = useState('email')
  const [checkValue, setCheckValue] = useState(true)
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(new Date())

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DemoFrame
        title="Button"
        description="Variants, sizes, disabled state."
        controls={
          <>
            <Select
              value={buttonVariant}
              onValueChange={(value) => setButtonVariant(value as typeof buttonVariant)}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">default</SelectItem>
                <SelectItem value="secondary">secondary</SelectItem>
                <SelectItem value="outline">outline</SelectItem>
                <SelectItem value="ghost">ghost</SelectItem>
                <SelectItem value="destructive">destructive</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={buttonSize}
              onValueChange={(value) => setButtonSize(value as typeof buttonSize)}
            >
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">md</SelectItem>
                <SelectItem value="sm">sm</SelectItem>
                <SelectItem value="lg">lg</SelectItem>
              </SelectContent>
            </Select>
            <Switch checked={buttonDisabled} onCheckedChange={setButtonDisabled} />
          </>
        }
      >
        <Button variant={buttonVariant} size={buttonSize} disabled={buttonDisabled}>
          Themed button
        </Button>
      </DemoFrame>

      <DemoFrame title="Input + Label" description="Text input with focus ring and placeholder.">
        <div className="space-y-2">
          <Label htmlFor="app-config-input">Project name</Label>
          <Input id="app-config-input" placeholder="modern-schadcn-stack" />
        </div>
      </DemoFrame>

      <DemoFrame title="Textarea" description="Multi-line text area with spacing and focus styles.">
        <Textarea defaultValue="Your custom design system is running on theme tokens." />
      </DemoFrame>

      <DemoFrame title="Select" description="Single value select.">
        <Select defaultValue="design">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="operations">Operations</SelectItem>
          </SelectContent>
        </Select>
      </DemoFrame>

      <DemoFrame
        title="Checkbox / Radio / Switch / Slider"
        description="Boolean and ranged form controls."
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Checkbox checked={checkValue} onChange={(e) => setCheckValue(e.target.checked)} />
            <Label>Enable notifications</Label>
          </div>
          <RadioGroup value={radioValue} onValueChange={setRadioValue} className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem
                value="email"
                checked={radioValue === 'email'}
                onCheckedChange={(checked) => checked && setRadioValue('email')}
              />
              Email
            </label>
            <label className="flex items-center gap-2 text-sm">
              <RadioGroupItem
                value="sms"
                checked={radioValue === 'sms'}
                onCheckedChange={(checked) => checked && setRadioValue('sms')}
              />
              SMS
            </label>
          </RadioGroup>
          <div className="flex items-center justify-between">
            <span className="text-sm">Compact mode</span>
            <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
          </div>
          <div className="space-y-1">
            <Slider value={sliderValue} onValueChange={setSliderValue} min={0} max={100} />
            <p className="text-muted-foreground text-xs">Value: {sliderValue[0]}%</p>
          </div>
        </div>
      </DemoFrame>

      <DemoFrame
        title="Form + Calendar"
        description="Form primitives and date picker style calendar."
      >
        <Form className="space-y-3">
          <FormItem>
            <FormLabel htmlFor="release-name">Release name</FormLabel>
            <FormControl>
              <Input id="release-name" defaultValue="v1.0.0" />
            </FormControl>
            <FormDescription>Use semantic versioning.</FormDescription>
            <FormMessage />
          </FormItem>
          <Calendar selected={calendarDate} onSelect={setCalendarDate} />
        </Form>
      </DemoFrame>
    </div>
  )
}

function NavigationDemos() {
  const [tab, setTab] = useState('overview')

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DemoFrame title="Breadcrumb" description="Location context in nested sections.">
        <Breadcrumb items={[{ label: 'Home', to: '/dashboard' }, { label: 'App config' }]} />
      </DemoFrame>

      <DemoFrame title="Pagination" description="Numbered controls with ellipsis and arrows.">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </DemoFrame>

      <DemoFrame title="Tabs" description="Segmented content switch.">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="states">States</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview tab content.</TabsContent>
          <TabsContent value="tokens">Token usage preview.</TabsContent>
          <TabsContent value="states">Interactive state matrix.</TabsContent>
        </Tabs>
      </DemoFrame>

      <DemoFrame
        title="Command + Dropdown menu"
        description="Searchable command box and action menu."
      >
        <div className="space-y-3">
          <Command>
            <CommandInput placeholder="Search components..." />
            <CommandList>
              <CommandGroup>
                <CommandItem>Button</CommandItem>
                <CommandItem>Input</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
          <DropdownMenu>
            <DropdownMenuTrigger className="border-input hover:bg-muted rounded-md border px-3 py-2 text-sm">
              Open menu
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Copy token name</DropdownMenuItem>
              <DropdownMenuItem>Inspect variant</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </DemoFrame>
    </div>
  )
}

function OverlaysDemos() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [popoverOpen, setPopoverOpen] = useState(false)

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DemoFrame title="Dialog" description="Modal with header/footer and actions.">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
          <DialogContent>
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle>Update palette</DialogTitle>
                <DialogClose />
              </div>
              <DialogDescription>Confirm updates to global color tokens.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setDialogOpen(false)}>Apply</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoFrame>

      <DemoFrame title="Alert dialog" description="Destructive confirmation style.">
        <p className="text-muted-foreground text-sm">
          Existing delete confirmation dialog is used in Dashboard jobs actions and follows themed
          styles.
        </p>
      </DemoFrame>

      <DemoFrame title="Sheet" description="Side panel with full-height content.">
        <Button onClick={() => setSheetOpen(true)}>Open sheet</Button>
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent side="right">
            <SheetHeader className="flex items-center justify-between">
              <SheetTitle>Theme Inspector</SheetTitle>
              <SheetClose />
            </SheetHeader>
            <SheetBody>
              <p className="text-sm">Side panel to inspect interactive component states.</p>
            </SheetBody>
          </SheetContent>
        </Sheet>
      </DemoFrame>

      <DemoFrame
        title="Popover / Hover card / Tooltip"
        description="Lightweight contextual overlays."
      >
        <div className="flex flex-wrap items-start gap-3">
          <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
            <PopoverTrigger className="border-input hover:bg-muted rounded-md border px-3 py-2 text-sm">
              Open popover
            </PopoverTrigger>
            <PopoverContent>Themed popover surface and border.</PopoverContent>
          </Popover>

          <HoverCard>
            <HoverCardTrigger className="border-input rounded-md border px-3 py-2 text-sm">
              Hover me
            </HoverCardTrigger>
            <HoverCardContent>Hover card content preview.</HoverCardContent>
          </HoverCard>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="border-input rounded-md border px-3 py-2 text-sm">
                Tooltip
              </TooltipTrigger>
              <TooltipContent>Tooltip content</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </DemoFrame>
    </div>
  )
}

function FeedbackDemos() {
  const [progress, setProgress] = useState(64)
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DemoFrame
        title="Progress"
        description="Progress bar with semantic primary color."
        controls={
          <Input
            type="number"
            className="w-20"
            value={progress}
            onChange={(event) =>
              setProgress(Math.max(0, Math.min(100, Number(event.target.value) || 0)))
            }
          />
        }
      >
        <Progress value={progress} />
      </DemoFrame>

      <DemoFrame title="Accordion" description="Expandable sections for dense content.">
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>What is themed here?</AccordionTrigger>
            <AccordionContent>
              Background, border, text, and focus states follow your tokens.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Can I add more sections?</AccordionTrigger>
            <AccordionContent>Yes. Each item can expose a variant/state matrix.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoFrame>
    </div>
  )
}

const SEGMENTED_CONTROL_ACCENTS: { value: SegmentedControlAccent; label: string }[] = [
  { value: 'default', label: 'Default (neutral)' },
  { value: 'primary', label: 'Primary' },
  { value: 'teal', label: 'Teal' },
  { value: 'orange', label: 'Orange' },
  { value: 'purple', label: 'Purple' },
  { value: 'green', label: 'Green' },
  { value: 'sky', label: 'Sky' },
  { value: 'lavender', label: 'Lavender' },
  { value: 'blue', label: 'Blue (#1178BD)' },
]

function LayoutUtilitiesDemos() {
  const rows = useMemo(() => Array.from({ length: 14 }, (_, i) => `Component row ${i + 1}`), [])
  const [segmentValue, setSegmentValue] = useState<'all' | 'active' | 'archived'>('all')
  const [accent, setAccent] = useState<SegmentedControlAccent>('blue')

  const segmentOptions: SegmentOption<'all' | 'active' | 'archived'>[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'archived', label: 'Archived' },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DemoFrame
        title="Segmented control"
        description="Filter-style chips; pick an accent to preview selected-state styling."
      >
        <div className="flex max-w-md flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-2">
              <Label htmlFor="segmented-accent">Accent</Label>
              <Select value={accent} onValueChange={(v) => setAccent(v as SegmentedControlAccent)}>
                <SelectTrigger id="segmented-accent" className="w-[200px]">
                  <SelectValue placeholder="Accent" />
                </SelectTrigger>
                <SelectContent>
                  {SEGMENTED_CONTROL_ACCENTS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <SegmentedControl
            value={segmentValue}
            onChange={setSegmentValue}
            options={segmentOptions}
            accent={accent}
            aria-label="Demo segmented control"
          />
        </div>
      </DemoFrame>

      <DemoFrame title="Scroll area" description="Bounded scroll with themed container.">
        <ScrollArea className="border-input h-44 rounded-md border p-2">
          <div className="space-y-2">
            {rows.map((row) => (
              <div key={row} className="bg-muted/50 rounded-md px-2 py-1 text-sm">
                {row}
              </div>
            ))}
          </div>
        </ScrollArea>
      </DemoFrame>

      <DemoFrame
        title="Button group + Theme toggle"
        description="Grouped controls and appearance switch."
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonGroup>
            <Button size="sm" variant="outline">
              Left
            </Button>
            <Button size="sm" variant="outline">
              Center
            </Button>
            <Button size="sm" variant="outline">
              Right
            </Button>
          </ButtonGroup>
          <ThemeToggle />
        </div>
      </DemoFrame>
    </div>
  )
}

export function AppConfigDemos({ category }: { category: AppConfigCategory }) {
  switch (category.id) {
    case 'data-display':
      return <DataDisplayDemos />
    case 'forms-inputs':
      return <FormsInputsDemos />
    case 'navigation':
      return <NavigationDemos />
    case 'overlays':
      return <OverlaysDemos />
    case 'feedback-status':
      return <FeedbackDemos />
    case 'layout-utilities':
      return <LayoutUtilitiesDemos />
    default:
      return null
  }
}
