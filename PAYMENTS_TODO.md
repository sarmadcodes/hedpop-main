# HedPop: Payments & Payouts, Outstanding Work

**Agreed model:** customers pay in the app. HedPop keeps a £2.00 service charge plus 10% commission + VAT (20% of the commission). The rest of the service price is transferred to the salon or barber at the end of each week.

**Example (£25.00 service):** customer pays £27.00 → HedPop keeps £2.00 + £2.50 + £0.50 → salon receives £22.00.

---

## Done

- [x] £2.00 service charge added to in-app checkout (not applied to pay-at-salon bookings)
- [x] Server-side pricing: the backend adds the charge, so the app can't change the price
- [x] Each booking stores its full split: service price, service charge, commission, VAT, salon payout
- [x] Backend endpoints to list what each salon is owed and to mark a salon as paid
- [x] Release APK built with the new checkout (arm64)

## 1. Required before go-live

| # | Task | Status |
|---|------|--------|
| 1.1 | Deploy the updated backend and admin panel | **To do (needs server access).** Committed locally in `backend` and `admin`, not pushed |
| 1.2 | End-to-end test in Stripe test mode | **Partly done.** Payout flow tested on a local test database; a real Stripe test-mode payment still needs the Stripe test keys |
| 1.3 | Fix the payout "mark paid" timing issue | **Done.** Only the bookings shown are paid; paying twice is refused; only past appointments are owed |

## 2. Weekly payout operations

| # | Task | Status |
|---|------|--------|
| 2.1 | Payouts page in the admin panel | **Done.** Admin → Payouts → To pay |
| 2.2 | Salon bank details | **Done.** Salons → Bank, or from the Payouts page; admin-only, validated |
| 2.3 | Payout history and CSV export | **Done.** Payouts → History |
| 2.4 | Payout statement for each salon | **Done.** Printable statement (Save as PDF) and a pre-filled email to the salon. Automatic sending would need an email service such as SMTP or Resend |

## 3. Policy confirmations (client)

| # | Item | Current behaviour |
|---|------|-------------------|
| 3.1 | Refunds on cancellations 24h+ before the appointment | Full £27.00 refunded, including the £2.00 service charge |
| 3.2 | VAT treatment of the £2.00 service charge | Treated as VAT-inclusive; confirm with HedPop's accountant |
| 3.3 | Late cancellations / no-shows | Not refunded; the salon is still owed its share |

## 4. Customer-facing polish

| # | Task |
|---|------|
| 4.1 | Show the £2.00 service charge as its own line on the booking confirmation and in My Bookings |
| 4.2 | Show the service charge on email/push receipts |
| 4.3 | Update the Terms / FAQ to explain the service charge |

## 5. Release

| # | Task |
|---|------|
| 5.1 | Build an Android App Bundle (AAB) with all architectures for the Play Store |
| 5.2 | iOS build and TestFlight check of the new checkout |
| 5.3 | Switch Stripe to live keys and run one small live transaction |

## Future (optional)

- **Stripe Connect:** salons link their bank account once, and weekly payouts with deductions happen automatically. This would replace the manual transfers in section 2.
