export type FieldType =
  | "text"
  | "number"
  | "textarea"
  | "select"
  | "multiselect"
  | "checkbox"
  | "switch"
  | "image"
   | "tags"; 

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { label: string; value: string }[];
  placeholder?: string;
  grid?: number;
  loading?: boolean;
  defaultValue?: any; // 

isAttribute?: boolean;
  mapTo?: string; // if the name of the back differnet
}
