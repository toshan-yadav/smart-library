export type Field =
  | {
      inputmode: "text" | "email" | "tel" | "numeric" | "search" | "url" | "none" | "decimal" | undefined;
      pattern: string | undefined;
      minLength: number | undefined;
      maxLength: number | undefined;
      name: string;
      label: string;
      type: "text" | "email" | "password" | "checkbox" | "file";
      required?: boolean;
      content?: string;
    }
  | {
      name: string;
      label: string;
      type: "select";
      options: string[];
      required?: boolean;
      content?: string;
    };

export interface Step {
  title: string;
  fields: Field[];
}

export interface FormSchema {
  steps: Step[];
}
