import api from './apiClient';

export const paymentService = {
  config: () => api.get('/payments/config'),
  startBooking: (payload) => api.post('/payments/booking', payload),
  confirmBooking: (bookingId) => api.post(`/payments/booking/${bookingId}/confirm`),
  releaseBooking: (bookingId) => api.post(`/payments/booking/${bookingId}/release`),
};

export default paymentService;
