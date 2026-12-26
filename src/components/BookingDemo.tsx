"use client";

import { useState } from "react";

import { buttonClass } from "@/components/buttonClass";
import { bookingConfirmation, bookingDemo } from "@/content/demos";

const radio = "peer absolute inset-0 size-full cursor-pointer opacity-0";
const option =
  "grid place-items-center rounded-[0.7rem] border font-medium tabular-nums transition-colors duration-150 peer-hover:border-cobalt peer-checked:border-cobalt peer-checked:bg-cobalt peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-night motion-reduce:transition-none forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:text-[HighlightText] forced-colors:peer-checked:forced-color-adjust-none";

/** Nothing here is sent or stored. */
export function BookingDemo() {
  const [day, setDay] = useState(bookingDemo.initialDay);
  const [time, setTime] = useState(bookingDemo.initialTime);
  const [booked, setBooked] = useState(false);
  const times =
    bookingDemo.days.find(({ value }) => value === day)?.times ?? [];

  return (
    <form
      className="rounded-[1.25rem] bg-white p-[clamp(1.25rem,3vw,2.25rem)] shadow-[0_2rem_4rem_-1.5rem_rgb(0_44_121/0.28)]"
      onSubmit={(event) => {
        event.preventDefault();
        setBooked(true);
      }}
    >
      <p className="mb-[1.4rem] flex justify-between gap-4 border-b border-line pb-5 leading-[1.35] text-muted">
        <span>
          <b className="block text-[1.1875rem] font-semibold tracking-[-0.01em] text-night">
            {bookingDemo.treatment}
          </b>
          {bookingDemo.duration}
        </span>
        <span>{bookingDemo.month}</span>
      </p>
      <fieldset className="min-w-0">
        <legend className="mb-[0.8rem] font-semibold">
          {bookingDemo.dayLegend}
        </legend>
        <div className="grid grid-cols-5 gap-[0.4rem]">
          {bookingDemo.days.map(({ short, number, value, times: dayTimes }) => (
            <label key={value} className="relative">
              <input
                className={radio}
                type="radio"
                name="dia"
                value={value}
                checked={value === day}
                onChange={() => {
                  setDay(value);
                  setTime(dayTimes[0] ?? "");
                  setBooked(false);
                }}
              />
              <span
                className={`${option} min-h-[4.2rem] content-center border-transparent bg-cream text-[0.9375rem]/tight`}
              >
                {short} <b className="text-[1.25rem] font-semibold">{number}</b>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-[1.4rem] min-w-0">
        <legend className="mb-[0.8rem] font-semibold">
          {bookingDemo.timeLegend}
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {times.map((value) => (
            <label key={value} className="relative">
              <input
                className={radio}
                type="radio"
                name="hora"
                value={value}
                checked={value === time}
                onChange={() => {
                  setTime(value);
                  setBooked(false);
                }}
              />
              <span className={`${option} min-h-12.5 border-[#8a94a5]`}>
                {value}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <button
        className={`${buttonClass} mt-6 w-full border-transparent bg-night text-white hover:bg-deep`}
      >
        {bookingDemo.action}
      </button>
      <output
        className={`mt-[0.9rem] block min-h-[3.1em] leading-normal ${booked ? "font-semibold text-cobalt" : "text-muted"}`}
      >
        {booked ? bookingConfirmation(day, time) : bookingDemo.note}
      </output>
    </form>
  );
}
