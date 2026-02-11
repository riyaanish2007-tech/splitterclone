# Product Requirements Document (PRD)

## 1. Product Overview

*Product Name:* Trip Cost Splitter (Working title)
*Tagline:* Split trip fuel costs fairly and instantly

Trip Cost Splitter is a lightweight web-based calculator that helps groups (friends, students, coworkers) fairly split fuel costs for shared trips. Users enter trip and vehicle details, and the product instantly calculates the total fuel cost and how much each person should pay. A clean, copyable summary is generated for easy sharing via WhatsApp, SMS, or other messaging apps.

The product prioritizes speed, clarity, and zero-friction usage—no login required.

---

## 2. Problem Statement

When people travel together by car or bike, calculating fuel expenses often leads to confusion, rough estimates, or awkward conversations. Existing solutions are either too complex, require apps/logins, or don’t generate a clean, shareable breakdown.

Users need a *fast, fair, and transparent* way to split fuel costs.

---

## 3. Target Users

### Primary Users

* Friends going on road trips
* College students sharing rides
* Office colleagues carpooling

### Secondary Users

* Ride-sharing groups
* Small travel groups without expense apps

---

## 4. User Goals

* Quickly calculate total trip fuel cost
* Split the cost equally among passengers
* Optionally include or exclude the vehicle owner
* Share a clear breakdown with the group

---

## 5. Key Use Case

1. User opens the website
2. Enters trip details (distance, mileage, fuel price, people)
3. Configures split rules
4. Clicks *Calculate Split*
5. Copies and shares the result via WhatsApp or text

---

## 6. Functional Requirements

### 6.1 Inputs

All inputs are user-defined:

* *Distance* (km)
* *Vehicle mileage* (km/l)
* *Fuel price* (₹/liter or custom)
* *Number of people in vehicle*
* *Fuel type* (Petrol / Diesel / Custom)

### 6.2 Configuration Options

* Include vehicle owner in split (checkbox)
* Rounding option (e.g., round to nearest ₹1)

### 6.3 Calculations

* Fuel consumed = Distance / Mileage
* Total fuel cost = Fuel consumed × Fuel price
* Per-person cost = Total fuel cost / Number of people

### 6.4 Output

* Total fuel cost (₹)
* Amount each person pays (₹)
* Summary of inputs

### 6.5 Shareable Summary (Copyable Text)

Generated output format:


TRIP COST SPLIT
------------------
Total cost: ₹400.56
Distance: 120 km
Mileage: 40 km/l
Fuel Price: ₹107.4/l
People: 3

SPLIT:
Each person pays: ₹107
(3 people paying including owner)


* One-click *Copy Summary* button

---

## 7. Non-Functional Requirements

* No login or signup required
* Mobile-first responsive design
* Loads in under 2 seconds
* Works on all modern browsers

---

## 8. UI / UX Guidelines

* Minimal, distraction-free layout
* Monospace font for calculator feel (reference: Aeonik Mono)
* Soft cream background with high-contrast inputs
* Clear hierarchy: Inputs → Action → Result

Reference design inspired by: splitter.co.in (provided)

---

## 9. Success Metrics

* Time to complete calculation < 30 seconds
* High copy/share interaction rate
* Repeat usage for group trips

---

## 10. Future Enhancements (Out of Scope for MVP)

* Per-person custom weights
* Saved trips
* Expense history
* Multi-currency support
* PWA / offline mode

---

## 11. MVP Scope Summary

✅ Core calculator
✅ Equal split logic
✅ Copyable share summary
✅ Responsive UI
❌ Accounts & payments
❌ Expense tracking

---

*Status:* Ready for Design & Development
