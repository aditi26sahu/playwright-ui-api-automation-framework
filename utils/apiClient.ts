import { APIRequestContext, expect } from '@playwright/test';

export class BookingApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async getBooking(bookingId: number) {
    const response = await this.request.get(`/booking/${bookingId}`);
    expect(response.ok()).toBeTruthy();
    return response;
  }

  async createBooking(payload: Record<string, unknown>) {
    return this.request.post('/booking', { data: payload });
  }
}
