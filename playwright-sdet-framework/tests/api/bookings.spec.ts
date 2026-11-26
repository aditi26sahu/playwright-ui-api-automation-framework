import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../../utils/apiClient';

const apiBaseURL = process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com';

test.describe('Restful Booker API', () => {
  test('should create a booking and retrieve it by ID', async ({ playwright }) => {
    const api = await playwright.request.newContext({ baseURL: apiBaseURL });
    try {
      const client = new BookingApiClient(api);
      const bookingPayload = {
        firstname: 'Aditi',
        lastname: 'Automation',
        totalprice: 250,
        depositpaid: true,
        bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
        additionalneeds: 'Breakfast'
      };

      const createResponse = await client.createBooking(bookingPayload);
      expect(createResponse.status()).toBe(200);
      const created = await createResponse.json();
      expect(created.bookingid).toBeTruthy();
      expect(created.booking.firstname).toBe('Aditi');

      const getResponse = await client.getBooking(created.bookingid);
      const booking = await getResponse.json();
      expect(booking.lastname).toBe('Automation');
      expect(booking.totalprice).toBe(250);
    } finally {
      await api.dispose();
    }
  });

  test('should return 404 for a non-existent booking ID', async ({ playwright }) => {
    const api = await playwright.request.newContext({ baseURL: apiBaseURL });
    try {
      const response = await api.get('/booking/0');
      expect([404, 405]).toContain(response.status());
    } finally {
      await api.dispose();
    }
  });
});
