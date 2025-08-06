// date-utils.service.ts
import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';

@Injectable({
  providedIn: 'root' // Recommended for services
})
export class DateUtilsService {
  constructor(private datePipe: DatePipe) {}

  formatTime(dateString: string): string {
    if (!dateString) return '';
    try {
      return this.datePipe.transform(dateString, ' HH:mm:ss') || '';
    } catch (e) {
      console.error('Error formatting date', e);
      return dateString;
    }
  }
}   