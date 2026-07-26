"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function PostPropertyForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-100 bg-green-50 p-8 text-center">
        <h2 className="text-lg font-semibold text-green-800">Property Submitted!</h2>
        <p className="mt-2 text-green-700">
          Our team will review your listing and contact you within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-slate-100 bg-white p-6 shadow-sm md:p-8"
    >
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-heading">
          Property Title
        </label>
        <input
          id="title"
          required
          className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          placeholder="e.g. 3 BHK Apartment in Powai"
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-heading">
            Property Type
          </label>
          <select
            id="type"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option>Apartment</option>
            <option>Villa</option>
            <option>Plot</option>
            <option>Commercial</option>
          </select>
        </div>
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-heading">
            City
          </label>
          <input
            id="city"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Mumbai"
          />
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-heading">
            Expected Price (₹)
          </label>
          <input
            id="price"
            type="number"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label htmlFor="area" className="block text-sm font-medium text-heading">
            Area (sq.ft)
          </label>
          <input
            id="area"
            type="number"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-heading">
          Description
        </label>
        <textarea
          id="description"
          rows={5}
          required
          className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          placeholder="Describe your property..."
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-heading">
            Your Name
          </label>
          <input
            id="name"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-heading">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            required
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
      <Button type="submit" size="lg" className="w-full md:w-auto">
        Submit Property
      </Button>
    </form>
  );
}
