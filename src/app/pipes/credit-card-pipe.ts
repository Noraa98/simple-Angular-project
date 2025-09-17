import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditCard',
})
export class CreditCardPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';

    // Ensure it's a string, keep only digits, and limit to 16 characters
    const digits = value.toString().replace(/\D/g, '').slice(0, 16);

    // Split into 4 parts using slice
    const part1 = digits.slice(0, 4);
    const part2 = digits.slice(4, 8);
    const part3 = digits.slice(8, 12);
    const part4 = digits.slice(12, 16);

    // Join non-empty parts with " - "
    return [part1, part2, part3, part4].filter((x) => x).join(' - ');
  }
}
