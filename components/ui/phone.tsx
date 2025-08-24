import type * as React from "react"
import { PhoneIcon } from "lucide-react"

export interface PhoneProps extends React.HTMLAttributes<HTMLDivElement> {}

function Phone({ className, ...props }: PhoneProps) {
  return <PhoneIcon className={className} {...props} />
}

export default Phone
