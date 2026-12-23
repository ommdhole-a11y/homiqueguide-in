"use client";

import { LoanEligibility, RentVsBuy, StampDutyByState, TotalCost } from "./HomeCostTools";
import { AreaConverter, HomeBudget, PropertyRoi, RentalYield, Sip } from "./MoneyTools";

const CALCULATOR_MAP = {
  sip: Sip, "stamp-duty": StampDutyByState, "total-cost": TotalCost, "loan-eligibility": LoanEligibility, "rent-vs-buy": RentVsBuy,
  "rental-yield": RentalYield, "home-buying-budget": HomeBudget, "area-converter": AreaConverter, roi: PropertyRoi,
};

export default function CalculatorWidget({ type, config }) {
  const Component = CALCULATOR_MAP[type];
  if (!Component) return <p className="text-muted">Calculator not found.</p>;
  return <Component config={config} />;
}
