import React from "react";
import illustrationThankYou from "../assets/images/illustration-thank-you.svg";

export default function ThankYouCard({ rating }) {
  return (
    <main className="min-h-screen flex justify-center items-center">
      <section className="card-gradient rounded-3xl p-8 max-w-sm w-full flex flex-col gap-6">
        <img
          src={illustrationThankYou}
          alt="illustration thank you"
          className="w-36"
        />
        <span className="bg-grey-950 text-orange-500 px-4 py-2 rounded-full text-sm">
          You selected {rating} out of 5
        </span>
        <div className="flex flex-col gap-3">
          <h1 className="text-white text-3xl font-bold">Thank you!</h1>
          <p className="text-grey-500 text-sm leading-relaxed">
            We appreciate you taking the time to give a rating. If you ever need
            more support, don't hesitate to get in touch!
          </p>
        </div>
      </section>
    </main>
  );
}
