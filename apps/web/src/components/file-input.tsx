import { Field, FieldDescription, FieldLabel } from "@/ui/field"
import { Input } from "@/ui/input"

function InputFile({
    label = "Picture",
    description = "Select a picture to upload.",
    ...props
}) {
  return (
    <Field>
      <FieldLabel htmlFor="picture">{label}</FieldLabel>
      <Input id="picture" type="file" {...props} />
      <FieldDescription>{description}</FieldDescription>
    </Field>
  )
}

export default InputFile