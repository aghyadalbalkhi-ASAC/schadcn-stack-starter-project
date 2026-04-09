import { FormattedMessage } from 'react-intl'
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/shared/ui/sheet'

import { AddEmployeeForm } from './add-employee-form'
import type { Employee } from '../types'

type AddEmployeeDrawerProps = {
  open: boolean
  cityOptions: readonly string[]
  onClose: () => void
  onSubmit: (employee: Omit<Employee, 'id'>) => void
}

export function AddEmployeeDrawer({
  open,
  cityOptions,
  onClose,
  onSubmit,
}: AddEmployeeDrawerProps) {
  return (
    <Sheet
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose()
      }}
    >
      <SheetContent side="right" aria-label="Add employee panel">
        <SheetHeader className="z-10 flex items-center justify-between">
          <div>
            <SheetTitle>
              <FormattedMessage id="users.add.drawerTitle" />
            </SheetTitle>
            <SheetDescription>
              <FormattedMessage id="users.add.drawerHint" />
            </SheetDescription>
          </div>
          <SheetClose
            onOpenChange={(nextOpen) => {
              if (!nextOpen) onClose()
            }}
          />
        </SheetHeader>
        <SheetBody>
          <AddEmployeeForm cityOptions={cityOptions} onCancel={onClose} onSubmit={onSubmit} />
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}
