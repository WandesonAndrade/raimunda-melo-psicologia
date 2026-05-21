/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Specialty {
  id: string;
  iconName: string;
  title: string;
  description: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  rating: number;
  text: string;
  author: string;
  age: number;
  initials: string;
}

export interface ScreeningQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    score: number;
  }[];
}

export interface AppointmentBooking {
  name: string;
  phone: string;
  email: string;
  preference: 'presencial' | 'online';
  mainReason: string;
  preferredDay: string;
  message: string;
}
