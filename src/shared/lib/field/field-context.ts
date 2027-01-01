import { createContext, useContext } from 'react';

export interface FieldContextValue {
  /** Id of the control; the `htmlFor` of the label points to it. */
  id: string;
  /** Space separated ids of the hint and error, for `aria-describedby`. */
  describedBy?: string;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

interface FieldControlOptions {
  id?: string;
  describedBy?: string;
  invalid?: boolean;
  disabled?: boolean;
}

/**
 * For inputs and triggers: takes id, description, invalid, required and disabled from the closest `Field`.
 * Outside a `Field` it adds nothing. `aria-describedby` is joined with an explicit one, and `id` comes from
 * `Field` (set your own with `<Field id>`, not on the control).
 * Put `attributes` on the native element after `{...props}`.
 */
export function useFieldControl({ id, describedBy, invalid = false, disabled = false }: FieldControlOptions = {}) {
  const field = useContext(FieldContext);
  // id принадлежит Field: иначе label (`htmlFor`) перестал бы указывать на поле
  const resolvedId = field?.id ?? id;
  const resolvedDescribedBy = [describedBy, field?.describedBy].filter(Boolean).join(' ') || undefined;

  return {
    invalid: invalid || (field?.invalid ?? false),
    disabled: disabled || (field?.disabled ?? false),
    attributes: {
      ...(resolvedId ? { id: resolvedId } : {}),
      ...(resolvedDescribedBy ? { 'aria-describedby': resolvedDescribedBy } : {}),
      ...(field?.required ? { 'aria-required': true as const } : {}),
      ...(field?.disabled ? { disabled: true as const } : {})
    }
  };
}
