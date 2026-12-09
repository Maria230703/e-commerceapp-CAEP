/**********************************************************\
 * Automatically produced by CA code generator            *
 *                                                        *
 * IMPORTANT NOTE:                                        *
 *                                                        *
 * Auto generated file. This file CAN be modified by you  *
 * Only in the custom zone.                               *
\**********************************************************/
/* #begin-template web-applications/caep-v6/src/app/app.validators.ejs */
// @c4-id: 08187148-a2fc-d37f-f2ea-005c29b1865d (web-application)
// <custom:imports>
import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { isNoU } from '@caep/common'
// </custom:imports>
/**
 * Supported data types for typed range validation.
 */
type SupportedDataTypes = 'uuid' | 'string' | 'date' | 'time' | 'datetime' | 'byte' | 'float' | 'numeric' | 'sequence' | 'decimal' | 'integer' | 'boolean' | 'uint8array' | 'short' | 'any' | 'dictionary' | 'dateonly' | 'datetimeoffset' | 'file';
/**
 * AppValidators provides a set of static methods for validating form controls.
 */
export class AppValidators {
  /**
   * Returns a validator that checks if the control's value is at least the specified minimum value.
   * @param value The minimum value.
   * @returns A ValidatorFn that checks for the minimum value.
   */
  public static minValue(value: number) {
    return Validators.min(value);
  }
  /**
   * Returns a validator that checks if the control's value does not exceed the specified maximum value.
   * @param value The maximum value.
   * @returns A ValidatorFn that checks for the maximum value.
   */
  public static maxValue(value: number) {
    return Validators.max(value);
  }
  /**
   * Returns a validator that checks if the control's value meets the specified minimum length.
   * @param value The minimum length.
   * @returns A ValidatorFn that checks for the minimum length.
   */
  public static minLength(value: number) {
    return Validators.minLength(value);
  }
  /**
   * Returns a validator that checks if the control's value does not exceed the specified maximum length.
   * @param value The maximum length.
   * @returns A ValidatorFn that checks for the maximum length.
   */
  public static maxLength(value: number) {
    return Validators.maxLength(value);
  }
  /**
   * Returns a validator that checks if the control's value is not null or undefined.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the control is null or undefined, otherwise null.
   */
  public static notNull(control: AbstractControl): ValidationErrors | null {
    return !isNoU(control.value) ? null : { notNull: { message: 'The field cannot be null.' } };
  }
  /**
   * Returns a validator that checks if the control's value is null or undefined.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the control is not null or undefined, otherwise null.
   */
  public static isNull(control: AbstractControl): ValidationErrors | null {
    return isNoU(control.value) ? null : { isNull: { message: 'The field must be null.' } };
  }
  /**
   * Returns a validator that checks if the control's value is not empty.
   * Considers null, empty string, and empty arrays as empty.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the control is empty, otherwise null.
   */
  public static notEmpty(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    const isEmpty = value == null || value === '' || (Array.isArray(value) && value.length === 0);
    return !isEmpty ? null : { notEmpty: { message: 'The field cannot be empty.' } };
  }
  /**
   * Returns a validator that checks if the control's value is empty.
   * Considers null, empty string, and empty arrays as empty.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the control is not empty, otherwise null.
   */
  public static empty(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    const empty = value == null || value === '' || (Array.isArray(value) && value.length === 0);
    return empty ? null : { empty: { message: 'The field must be empty.' } };
  }
  /**
   * Returns a validator that checks if the control's value matches another field's value.
   * @param fieldName The name of the field to compare with (will be converted to camelCase).
   * @returns A ValidatorFn that checks if the values match.
   */
  public static compare(fieldName: string): ValidatorFn {
    const camelCaseField = fieldName.charAt(0).toLowerCase() + fieldName.slice(1);
    return (control: AbstractControl): ValidationErrors | null => {
      const parent = control.parent;
      if (!parent) return null;
      const compareControl = parent.get(camelCaseField);
      const otherFieldValue = compareControl?.value;
      return control.value === otherFieldValue
        ? null
        : { compare: { message: `The field must match ${fieldName}.` } };
    };
  }
  /**
   * Returns a validator that checks if the control's value has a specific length or is within a length range.
   * @param length The exact length or maximum length of the string.
   * @param minimumLength Optional minimum length for range validation.
   * @returns A ValidatorFn that checks the string length.
   */
  public static stringLength(length: number, minimumLength?: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value || '';
      const valueLength = value.length;
      if (minimumLength !== undefined) {
        if (valueLength < minimumLength || valueLength > length) {
          return {
            stringLength: {
              message: `The field must be between ${minimumLength} and ${length} characters long.`,
            },
          };
        }
      } else {
        if (valueLength !== length) {
          return { stringLength: { message: `The field must be exactly ${length} characters long.` } };
        }
      }
      return null;
    };
  }
  /**
   * Returns a validator that checks if the control's value is a valid URL.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the URL is invalid, otherwise null.
   */
  public static url(control: AbstractControl): ValidationErrors | null {
    const urlRegex = /^(https?:\/\/)?([\w\-]+\.)+[a-z]{2,6}(:[0-9]{1,5})?(\/[^\s]*)?$/i;
    return urlRegex.test(control.value)
      ? null
      : { url: { message: 'The field must be a valid URL.' } };
  }
  /**
   * Returns a validator that checks if the control's value is a valid phone number.
   * Accepts international format with optional + prefix and 7-15 digits.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the phone number is invalid, otherwise null.
   */
  public static phone(control: AbstractControl): ValidationErrors | null {
    const phoneRegex = /^[+]?[0-9\s\-()]{7,15}$/;
    return phoneRegex.test(control.value)
      ? null
      : { phone: { message: 'The field must be a valid phone number.' } };
  }
  /**
   * Returns a validator that checks if the file has one of the allowed extensions.
   * @param allowedExtensions Array of allowed file extensions (e.g., ['jpg', 'png', 'pdf']).
   * @returns A ValidatorFn that checks the file extension.
   */
  public static fileExtensions(allowedExtensions: string[]): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const fileName: string = control.value || '';
      const extension = fileName.split('.').pop();
      return allowedExtensions.includes(extension!)
        ? null
        : { fileExtensions: { message: `The file must have one of the following extensions: ${allowedExtensions.join(', ')}` } };
    };
  }
  /**
   * Returns an async validator that performs remote validation via HTTP POST request.
   * @param action The action name for the validation endpoint.
   * @param controller The controller name for the validation endpoint.
   * @param areaName Optional area name or full URL for the validation endpoint.
   * @param routeName Optional route name to append to the URL.
   * @returns A ValidatorFn that performs async remote validation.
   */
  public static remote(action: string, controller: string, areaName?: string, routeName?: string): ValidatorFn {
    return async (control: AbstractControl): Promise<ValidationErrors | null> => {
      if (!control.value) return null;
      let area = areaName ? '' + areaName : undefined;
      let baseUrl: string = window.location.origin;
      if (area?.startsWith('http')) {
        const urlPattern = /^(https?:\/\/[^\/]+\/?)(.*)$/;
        const match = area.match(urlPattern);
        if (match) {
          baseUrl = match[1];
          area = match[2] || '';
        }
      }
      const url = new URL(`${area ? `/${area}` : ''}/${controller}/${action}/${routeName ?? ''}`, baseUrl);
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ value: control.value }),
        });
        if (response.ok) {
          const result = await response.json();
          return result ? null : { remote: { message: 'The field failed remote validation.' } };
        } else {
          return { remote: { message: 'An error occurred during remote validation.' } };
        }
      } catch {
        return { remote: { message: 'A network error occurred during remote validation.' } };
      }
    };
  }
  /**
   * Returns a validator that checks if the control's value is within a specified numeric range.
   * @param min The minimum value.
   * @param max The maximum value.
   * @returns A ValidatorFn that validates the range.
   */
  public static rangeValue(min: number, max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value == null || value === '') return null;
      return value < min || value > max ? { rangeValue: { min, max, actual: value } } : null;
    };
  }
  /**
   * Returns a validator that checks if the control's value is within a specified range for a given data type.
   * @param typeOf The data type to validate (e.g., 'string', 'date', 'integer', 'uuid').
   * @param minValue The minimum value for the range.
   * @param maxValue The maximum value for the range.
   * @returns A ValidatorFn that validates the typed range.
   */
  public static rangeValueTyped(typeOf: SupportedDataTypes, minValue: unknown, maxValue: unknown): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value === null || value === undefined) {
        return null;
      }
      let isValid: boolean = true;
      switch (typeOf) {
        case 'string':
          isValid = value.length >= (minValue as number) && value.length <= (maxValue as number);
          break;
        case 'uuid':
          const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
          isValid = uuidRegex.test(value);
          break;
        case 'date':
        case 'dateonly':
          const dateValue = new Date(value);
          dateValue.setHours(0, 0, 0, 0);
          const minDate = new Date(minValue as number);
          minDate.setHours(0, 0, 0, 0);
          const maxDate = new Date(maxValue as number);
          maxDate.setHours(0, 0, 0, 0);
          const comparingDate = dateValue.getTime();
          const comparingMinDate = minDate.getTime();
          const comparingMaxDate = maxDate.getTime();
          isValid = comparingDate >= comparingMinDate && comparingDate <= comparingMaxDate;
          break;
        case 'datetime':
        case 'datetimeoffset':
        case 'time':
          const dateValue1 = new Date(value).getTime();
          const minDate1 = new Date(minValue as number).getTime();
          const maxDate1 = new Date(maxValue as number).getTime();
          isValid = dateValue1 >= minDate1 && dateValue1 <= maxDate1;
          break;
        case 'numeric':
        case 'decimal':
        case 'float':
        case 'integer':
        case 'short':
        case 'sequence':
          isValid = (value as number) >= (minValue as number) && (value as number) <= (maxValue as number);
          break;
        case 'boolean':
          isValid = typeof value === 'boolean';
          break;
        case 'byte':
        case 'uint8array':
          isValid = (value.length as number) >= (minValue as number) && (value.length as number) <= (maxValue as number);
          break;
        default:
          return { rangeValueTyped: { message: `Unsupported type: ${typeOf}` } };
      }
      return isValid
        ? null
        : {
          rangeValueTyped: {
            message: `The value must be between ${minValue} and ${maxValue} for type ${typeOf}.`,
          },
        };
    };
  }
  /**
   * Returns a validator that always passes validation.
   * Effectively disables validation for a control.
   * @returns Always returns null.
   */
  public static validateNever(): ValidationErrors | null {
    return null; // Always returns null, effectively disabling validation.
  }
  /**
   * Returns a validator that checks if the control's value is exactly null.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the control is not null, otherwise null.
   */
  public static null(control: AbstractControl): ValidationErrors | null {
    return control.value === null ? null : { null: { message: 'The field must be null.' } };
  }
  /**
   * Returns a validator that checks if the control's value is not equal to a specified value or another field's value.
   * @param compareValue Optional value to compare against.
   * @param property Optional property name to compare with (will be converted to camelCase).
   * @param comparer Optional custom comparer (not yet implemented).
   * @returns A ValidatorFn that checks inequality.
   */
  public static notEqual(compareValue?: unknown, property?: string, comparer?: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let valueToCompare = compareValue;
      if (property) {
        if (!control.parent) return null;
        const camelCaseProperty = property.charAt(0).toLowerCase() + property.slice(1);
        const parentControl = control.parent.get(camelCaseProperty);
        if (!parentControl) return null;
        valueToCompare = parentControl.value;
      }
      if (isNoU(valueToCompare)) return null;
      if (comparer) {
        console.log('Custom comparers are not implemented yet.');
      }
      return control.value !== valueToCompare
        ? null
        : { notEqual: { message: `The field must not equal ${valueToCompare}.` } };
    };
  }
  /**
   * Returns a validator that checks if the control's value is equal to a specified value or another field's value.
   * @param compareValue Optional value to compare against.
   * @param property Optional property name to compare with (will be converted to camelCase).
   * @param comparer Optional custom comparer (not yet implemented).
   * @returns A ValidatorFn that checks equality.
   */
  public static equal(compareValue?: unknown, property?: string, comparer?: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let valueToCompare = compareValue;
      if (property) {
        if (!control.parent) return null;
        const camelCaseProperty = property.charAt(0).toLowerCase() + property.slice(1);
        const parentControl = control.parent.get(camelCaseProperty);
        if (!parentControl) return null;
        valueToCompare = parentControl.value;
      }
      if (isNoU(valueToCompare)) return null;
      if (comparer) {
        console.log('Custom comparers are not implemented yet.');
      }
      return control.value === valueToCompare
        ? null
        : { equal: { message: `The field must equal ${valueToCompare}.` } };
    };
  }
  /**
   * Returns a validator that checks if the control's value length is within a specified range.
   * @param min The minimum length.
   * @param max The maximum length.
   * @returns A ValidatorFn that checks the length range.
   */
  public static extLength(min: number, max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value || '';
      const length = value.length;
      return length >= min && length <= max
        ? null
        : { length: { message: `The field must be between ${min} and ${max} characters.` } };
    };
  }
  /**
   * Returns a validator that checks if the control's numeric value is less than a specified value.
   * @param value The value to compare against.
   * @returns A ValidatorFn that checks if the control value is less than the specified value.
   */
  public static lessThan(value: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null =>
      +control.value < value ? null : { lessThan: { message: `The field must be less than ${value}.` } };
  }
  /**
   * Returns a validator that checks if the control's numeric value is less than or equal to a specified value.
   * @param value The value to compare against.
   * @returns A ValidatorFn that checks if the control value is less than or equal to the specified value.
   */
  public static lessThanOrEqualTo(value: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null =>
      +control.value <= value ? null : { lessThanOrEqualTo: { message: `The field must be less than or equal to ${value}.` } };
  }
  /**
   * Returns a validator that checks if the control's numeric value is greater than a specified value.
   * @param value The value to compare against.
   * @returns A ValidatorFn that checks if the control value is greater than the specified value.
   */
  public static greaterThan(value: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null =>
      +control.value > value ? null : { greaterThan: { message: `The field must be greater than ${value}.` } };
  }
  /**
   * Returns a validator that checks if the control's numeric value is greater than or equal to a specified value.
   * @param value The value to compare against.
   * @returns A ValidatorFn that checks if the control value is greater than or equal to the specified value.
   */
  public static greaterThanOrEqualTo(value: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null =>
      +control.value >= value ? null : { greaterThanOrEqualTo: { message: `The field must be greater than or equal to ${value}.` } };
  }
  /**
   * Returns a validator that checks if the control's value is a valid enum value.
   * @param enumType The enum type to validate against.
   * @returns A ValidatorFn that checks if the value is in the enum.
   */
  public static isInEnum(enumType: unknown): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (isNoU(value)) {
        return null;
      }
      const enumValues = Object.values(enumType as unknown[]);
      return enumValues.includes(value)
        ? null
        : { isInEnum: { message: `The value must be one of: ${enumValues.join(', ')}` } };
    };
  }
  /**
   * Returns a validator that checks if the control's value is a valid enum name (key).
   * @param enumType The enum type to validate against.
   * @param caseSensitive Whether the comparison should be case-sensitive (default: true).
   * @returns A ValidatorFn that checks if the value is a valid enum name.
   */
  public static enumName(enumType: unknown, caseSensitive = true): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) return null;
      const enumNames = Object.keys(enumType as Record<string, unknown>);
      const isValid = caseSensitive
        ? enumNames.includes(control.value)
        : enumNames.some((name) => name.toLowerCase() === control.value.toLowerCase());
      return isValid
        ? null
        : { enumName: { message: `The value must be a valid enum name in ${caseSensitive ? 'case-sensitive' : 'case-insensitive'} mode.` } };
    };
  }
  /**
   * Returns a validator that checks if the control's numeric value is between min and max, excluding the boundaries.
   * @param min The minimum value (exclusive).
   * @param max The maximum value (exclusive).
   * @returns A ValidatorFn that checks if the value is exclusively between min and max.
   */
  public static exclusiveBetween(min: number, max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      return value > min && value < max
        ? null
        : { exclusiveBetween: { message: `The value must be between ${min} and ${max}, excluding the boundaries.` } };
    };
  }
  /**
   * Returns a validator that checks if the control's numeric value is between min and max, including the boundaries.
   * @param min The minimum value (inclusive).
   * @param max The maximum value (inclusive).
   * @returns A ValidatorFn that checks if the value is inclusively between min and max.
   */
  public static inclusiveBetween(min: number, max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      return value >= min && value <= max
        ? null
        : { inclusiveBetween: { message: `The value must be between ${min} and ${max}, including the boundaries.` } };
    };
  }
  /**
   * Returns a validator that checks if the control's value matches a specified regular expression.
   * @param regex The regular expression pattern to match against.
   * @returns A ValidatorFn that checks if the value matches the pattern.
   */
  public static matches(regex: RegExp): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null =>
      regex.test(control.value)
        ? null
        : { matches: { message: `The value must match the pattern ${regex}.` } };
  }
  /**
   * Returns a validator that checks if the control's value is a valid credit card number.
   * Validates format only (13-19 digits), does not perform Luhn algorithm check.
   * @param control The form control to validate.
   * @returns A ValidationErrors object if the credit card number is invalid, otherwise null.
   */
  public static creditCard(control: AbstractControl): ValidationErrors | null {
    const creditCardRegex = /^[0-9]{13,19}$/;
    return creditCardRegex.test(control.value)
      ? null
      : { creditCard: { message: 'The field must be a valid credit card number.' } };
  }
  /**
   * Returns a validator that checks if a numeric value has the specified precision and scale.
   * @param maxPrecision The maximum number of total digits.
   * @param maxScale The maximum number of decimal places.
   * @param ignoreTrailingZeros Whether to ignore trailing zeros in scale validation (default: false).
   * @returns A ValidatorFn that validates precision and scale.
   */
  public static precisionScale(maxPrecision: number, maxScale: number, ignoreTrailingZeros = false): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as number;
      if (value == null) return null;
      const [integerPart, decimalPart] = value.toString().split('.');
      const precision = integerPart.length + (decimalPart ? decimalPart.length : 0);
      const scale = decimalPart ? decimalPart.length : 0;
      const validPrecision = precision <= maxPrecision;
      const validScale = scale <= maxScale || (ignoreTrailingZeros && scale === 0);
      return validPrecision && validScale
        ? null
        : { precisionScale: { message: `The field must have at most ${maxPrecision} precision and ${maxScale} scale.` } };
    };
  }
  /**
   * Returns a validator that uses a custom predicate function to validate the control's value.
   * @param predicate A function that takes the control value and returns true if valid, false otherwise.
   * @returns A ValidatorFn that validates using the provided predicate.
   */
  public static predicate(predicate: (value: unknown) => boolean): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null =>
      predicate(control.value)
        ? null
        : { predicate: { message: 'The field must satisfy the predicate.' } };
  }
  // <custom:validators>
  // </custom:validators>
}
