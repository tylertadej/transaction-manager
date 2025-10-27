import React, {useEffect} from 'react'
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/dropdown'
import { Button } from '@heroui/button'

export const StatusFilter = ({ setStatusFilter }: { setStatusFilter: (status: string) => void }) => {
  // not a fan of this API: https://www.heroui.com/docs/components/dropdown#single-selection
  const [selectedKeys, setSelectedKeys] = React.useState(new Set(['all']))

  const selectedValue = React.useMemo(
    () => Array.from(selectedKeys).join(', ').replace(/_/g, ''),
    [selectedKeys],
  )

  // hacky way to get the selected value from the dropdown due to HeroUI's single selection API
  useEffect(() => {
    if (selectedValue === 'all') {
      setStatusFilter('')
    } else {
      setStatusFilter(selectedValue)
    }
  }, [selectedValue, setStatusFilter])

  return (
    <div className="mb-4 flex items-center gap-2">
      <span aria-hidden>Filter by status:</span>
      <Dropdown>
        <DropdownTrigger>
          <Button className="capitalize" variant="bordered">
            {selectedValue}
          </Button>
        </DropdownTrigger>
        <DropdownMenu
          disallowEmptySelection
          aria-label="Filter by status"
          selectedKeys={selectedKeys}
          selectionMode="single"
          variant="flat"
          // TODO fix type error
          onSelectionChange={setSelectedKeys}
        >
          <DropdownItem key="all">All</DropdownItem>
          <DropdownItem key="pending">Pending</DropdownItem>
          <DropdownItem key="completed">Completed</DropdownItem>
          <DropdownItem key="failed">Failed</DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </div>
  )
}
