import type { FieldError, Ref, ValidateResult } from '../types';
import isBoolean from '../utils/isBoolean';
import isString from '../utils/isString';

export default function getValidateError(
  result: ValidateResult,
  ref: Ref,
  type = 'validate',
): FieldError | void {
  if (
    (isBoolean(result) && !result) || isString(result) ||
    (Array.isArray(result) && result.every(isString)) {
    return {
      type,
      message: isString(result) ? result : '',
      ref,
    };
  }
}
