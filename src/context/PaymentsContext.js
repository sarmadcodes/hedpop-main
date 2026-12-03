import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Linking } from 'react-native';
import { initStripe, useStripe } from '@stripe/stripe-react-native';
import paymentService from '../services/paymentService';

// Online payment is switched on from the server (when Stripe keys are added).
// Until then `enabled` stays false and booking keeps the pay-at-salon flow.
const PaymentsContext = createContext({ enabled: false, ready: false, config: null });

export const PAYMENT_RETURN_URL = 'hedpop://stripe-redirect';

export const PaymentsProvider = ({ children }) => {
  const [state, setState] = useState({ enabled: false, ready: false, config: null });
  const { handleURLCallback } = useStripe();

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const config = await paymentService.config();
        if (!config?.enabled || !config.publishableKey) {
          if (alive) setState({ enabled: false, ready: true, config });
          return;
        }
        await initStripe({
          publishableKey: config.publishableKey,
          merchantIdentifier: config.merchantIdentifier,
          urlScheme: 'hedpop',
        });
        if (alive) setState({ enabled: true, ready: true, config });
      } catch {
        // Can't reach the server or Stripe: fall back to pay at the salon.
        if (alive) setState({ enabled: false, ready: true, config: null });
      }
    })();
    return () => { alive = false; };
  }, []);

  // Card checks (3-D Secure) and bank apps come back via hedpop:// links.
  useEffect(() => {
    if (!state.enabled) return undefined;
    const sub = Linking.addEventListener('url', ({ url }) => {
      if (url) handleURLCallback(url).catch(() => {});
    });
    return () => sub.remove();
  }, [state.enabled, handleURLCallback]);

  const value = useMemo(() => state, [state]);
  return <PaymentsContext.Provider value={value}>{children}</PaymentsContext.Provider>;
};

export const usePayments = () => useContext(PaymentsContext);
