import React, { useState } from "react";
import { motion } from "framer-motion"; 
import {   Truck, WashingMachine, Shirt } from "lucide-react";

export default function BookNow() {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState("");
  const [cart, setCart] = useState([]);
  const [steam, setSteam] = useState(false);
  const [incense, setIncense] = useState(false);
  const [fragrance, setFragrance] = useState(null);
  const [packaging, setPackaging] = useState("Plastic Packaging");
  const [card, setCard] = useState({ from: "", to: "" });
  const [allergyConfirmed, setAllergyConfirmed] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  // 👇 Add this in your component (state)
const [selectedOud, setSelectedOud] = useState(false);


  const garmentsList = [
    { id: "thobe", name: "Thobe", price: 4, icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvl7K-X2GZ3uLjmSwHf8KBVJUSg63_DkKX7A&s" },
    { id: "shirt", name: "Shirt", price: 3, icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxE5YnCs8QXWaQ1sO_tY6yyYOniduJZcYpTg&s" },
    { id: "abaya", name: "Abaya", price: 5, icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiOfpi45PP6IDTf90dEXtdg9mmljpXN4XZzA&s" },
    { id: "suit", name: "Men's Suit", price: 12, icon: "https://monark.com.pk/cdn/shop/files/FH1A2130.jpg?v=1760535153&width=600" },
    { id: "dress", name: "Dress", price: 7, icon: "https://media.istockphoto.com/id/1440977634/photo/vertical-shot-of-the-beautiful-pink-dress-isolated-on-the-white-background.jpg?s=612x612&w=0&k=20&c=3lSPxjs-xh7PGeW2eGnPlawyw9gcJPlnc1QWnwnkNyI=" },
    { id: "trousers", name: "Trousers", price: 3, icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfh-GP5b5vZalGpiFDj6W46Umhsbukx3xoDg&s" },
    { id: "scarf", name: "Scarf", price: 2, icon: "https://www.threaditionz.com/cdn/shop/files/37-5_5342c791-e79d-47d6-ae03-069da6c76496.jpg?v=1708178677" },
    { id: "bedsheet", name: "Bedsheet", price: 10, icon: "https://bechlo.pk/cdn/shop/products/whs8NRFl2z.jpg?v=1692398525&width=1214" },
    { id: "ghutra", name: "Ghutra", price: 2, icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoBvLCdFaEiRopaN-Mz8OOkWbJcq0zhNZ7AQ&s" },
    { id: "jalabiya", name: "Jalabiya", price: 5, icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWwH7kgCSa1I2oH1ZRFSNxWQfEJTmCV0Lq3Q&s" },
  ];

  // Add to cart
  function addToCart(item) {
    setCart((c) => {
      const found = c.find((x) => x.id === item.id);
      if (found) return c.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x));
      return [...c, { ...item, qty: 1 }];
    });
  }

  function subtotal() {
    return cart.reduce((s, g) => s + g.price * g.qty, 0);
  }

  const packagingPrice = () =>
    packaging === "Premium Fabric Packaging" ? 15 : packaging === "Luxury Gift Box" ? 30 : 0;

  const fragrancePrice = () => (fragrance ? 5 : 0);
  const extrasPrice = () => (steam ? 4 : 0) + (incense ? 0 : 0);
  const finalTotal = () => subtotal() + packagingPrice() + fragrancePrice() + extrasPrice();

  // Step Navigation
  const next = () => {
    if (step === 6 && !card.from.trim()) {
      alert("Please enter your name in the 'From' field before confirming.");
      return;
    }
    setStep((s) => Math.min(6, s + 1));
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  // Final Booking Handler
  const handleBookNow = () => {
    if (incense && !allergyConfirmed) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 4000);
      return;
    }
    alert("✅ Order booked successfully!");
  };

  const ServiceButton = ({ icon, title, desc }) => (
    <button
      onClick={() => setServiceType(title)}
      className={`border  border-gray-200 rounded-lg p-6 text-left hover:shadow-sm transition flex flex-col items-center justify-center ${
        serviceType === title ? "ring-2 ring-yellow-400 bg-yellow-50" : ""
      }`}
    >
       {icon && <div className="mb-2">{icon}</div>}
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-500 mt-2">{desc}</div>
    </button>
  );

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-[#483726] to-[#e9ddcf] p-6 sm:p-8 font-sans mt-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden">
            {/* Progress Bar */}
            <div className="w-full h-2 bg-white mt-3 rounded-full">
              <div className="h-2 bg-yellow-500 rounded-r-xl" style={{ width: `${(step / 6) * 100}%` }} />
            </div>

            <div className="bg-[#3e2d1f] text-yellow-300 py-6 px-6">
              <h2 className="text-center text-xl font-semibold">AKOYA PREMIUM LAUNDRY</h2>
              <p className="text-center text-sm mt-1">Step {step} of 6</p>
            </div>

            {/* Step Content */}
            <div className="p-6 min-h-[420px]">
            
{step === 1 && (
  <div>
    <h3 className="text-lg font-medium mb-4 text-gray-800">
      Choose Service Type:
    </h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ServiceButton
        icon={<Truck className="w-8 h-8 text-orange-500" />}
        title="Iron Only"
        desc="Ironing without washing"
      />

      <ServiceButton
        icon={<WashingMachine className="w-8 h-8 text-blue-500" />}
        title="Washing & Iron"
        desc="Complete washing with ironing"
      />

      <ServiceButton
        icon={<Shirt className="w-8 h-8 text-green-500" />}
        title="Dry Clean"
        desc="Professional dry cleaning"
      />
    </div>
  </div>
)}
 

              {/* STEP 2 */}
              {step === 2 && (
                <div>
                  <h3 className="text-lg font-medium mb-4">Select Garments</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {garmentsList.map((g) => (
                      <div
                        onClick={() => addToCart(g)}
                        key={g.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:shadow-sm transition cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <img src={g.icon} alt={g.name} className="w-10 h-10 object-contain" />
                          <div>
                            <div className="font-medium">{g.name}</div>
                            <div className="text-xs text-gray-500">{g.price} QAR</div>
                          </div>
                        </div>
                        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">+</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3 - EXTRAS */}
              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-800">Extras</h3>
                  {/* Steam */}
                  <div>
                    <p className="font-medium mb-2">Steam Finishing (+4 QAR)</p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setSteam(true)}
                        className={`px-38 py-3 rounded border ${
                          steam ? "border-yellow-500 bg-yellow-50" : "border-gray-300"
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => setSteam(false)}
                        className={`px-38 py-3 rounded border ${
                          !steam ? "border-yellow-500 bg-yellow-50" : "border-gray-300"
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  {/* Oud */}
                  <div>
                    <p className="font-medium mb-2">Would you like Oud Incense?</p>
                    <div className="flex gap-3 mb-4">
                      <button
                        onClick={() => setIncense(true)}
                        className={`px-38 py-3 rounded border ${
                          incense ? "border-yellow-500 bg-yellow-50" : "border-gray-300"
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => setIncense(false)}
                        className={`px-38 py-3 rounded border ${
                          !incense ? "border-yellow-500 bg-yellow-50" : "border-gray-300"
                        }`}
                      >
                        No
                      </button>
                    </div>

                    {incense && (
                      <div className="space-y-4">
                      <div
  onClick={() => setSelectedOud(!selectedOud)}
  className={`relative bg-white p-6 rounded-2xl shadow-md w-full max-w-sm cursor-pointer transition-all duration-200 ${
    selectedOud ? "border-2 border-yellow-500 bg-yellow-50 shadow-lg" : "border border-transparent"
  }`}
>
  <img
    src="https://lundary.vercel.app/home/fragrance.jpg"
    alt="Oud Perfume"
    className="w-60 h-50 object-cover rounded-xl shadow mx-auto mb-3"
  />
  <h4 className="text-center font-semibold">Premium Cambodian Oud</h4>

  {/* ✅ Tick + Selected Label */}
  {selectedOud && (
    <div className="absolute top-2 right-2 flex items-center gap-1 text-yellow-600 text-xs font-semibold bg-white/80 px-2 py-1 rounded-lg shadow-sm">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <span>Selected</span>
    </div>
  )}
</div>

                        <div className="flex items-start gap-3 mt-4 border border-blue-300 py-3 px-3 rounded-md bg-blue-50">
                          <input
                            type="checkbox"
                            checked={allergyConfirmed}
                            onChange={() => setAllergyConfirmed(!allergyConfirmed)}
                            className="mt-1"
                          />
                          <label className="text-blue-900 text-sm">
                            I confirm that I have no allergy to Oud and its components.
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

{step === 4 && (
  <div className="overflow-hidden">
    <h3 className="text-lg font-medium mb-4">
      Would you like your clothes to be perfumed?
    </h3>

    <div className="flex justify-around items-center mb-2">
      <h1 className="text-amber-600 font-semibold">Women's</h1>
      <h1 className="text-amber-600 font-semibold">Men's</h1>
    </div>

    <hr className="mb-4 text-gray-400" />

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[ 
        {
          id: 1,
          name: "Dark Night",
          type: "Women's",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIidPl-0YWjxa2owG4Nu3qXDQOXbiYb1CfhA&s",
        },
        {
          id: 2,
          name: "Maknoon",
          type: "Where Sparkle Meets Scent",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS4AsazPtlo-QCJZzzInDf9lGvR4gUXFEooA&s",
        },
        {
          id: 3,
          name: "Sadaf",
          type: "The Secret of Your Allure",
          img: "https://lundary.vercel.app/home/sadf.jpg",
        },
        {
          id: 4,
          name: "Mad",
          type: "Where Sparkle Meets Scent",
          img: "https://lundary.vercel.app/home/mad.jpg",
        },
        {
          id: 5,
          name: "Lulwa",
          type: "Women's",
          img: "https://lundary.vercel.app/home/lulwa.jpg",
        },
      ].map((f) => (
        <div
          key={f.id}
          onClick={() => setFragrance(f.name)}
          className={`relative border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
            fragrance === f.name
              ? "border-yellow-500 bg-yellow-50 shadow-lg"
              : "hover:shadow-md bg-white"
          }`}
        >
          <img
            src={f.img}
            alt={f.name}
            className="rounded-lg mb-3 w-full h-48 object-cover"
          />

          <div className="font-semibold text-gray-800">{f.name}</div>
          <div className="text-sm text-gray-500">{f.type}</div>

          {/* ✅ Show “Selected + Tick” */}
          {fragrance === f.name && (
            <div className="flex items-center justify-center gap-1 text-amber-500 text-xs font-semibold mt-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-amber-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Selected</span>
            </div>
          )}
        </div>

        
      ))}
    </div>
      <div className="flex items-start gap-3 mt-4 border border-blue-300 py-3 px-3 rounded-md bg-blue-50">
                          <input
                            type="checkbox"
                            checked={allergyConfirmed}
                            onChange={() => setAllergyConfirmed(!allergyConfirmed)}
                            className="mt-1"
                          />
                          <label className="text-blue-900 text-sm">
                            I confirm that I have no allergy to Oud and its components.
                          </label>
                        </div>
  </div>
)}




        {/* STEP 5 */}
{step === 5 && (
  <div>
    <h3 className="text-lg font-medium mb-4 text-gray-800">Choose Packaging</h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        {
          name: "Plastic Packaging",
          price: "Free",
          img: "https://lundary.vercel.app/home/professionalCollection.jpg",
        },
        {
          name: "Premium Fabric Packaging",
          price: "+15 QAR",
          img: "https://lundary.vercel.app/home/package.jpg",
        },
        {
          name: "Luxury Gift Box",
          price: "+30 QAR",
          img: "https://lundary.vercel.app/home/BOX.jpeg",
        },
      ].map((p) => (
        <div
          key={p.name}
          onClick={() => setPackaging(p.name)}
          className={`relative flex flex-col items-center justify-between border rounded-xl p-4 cursor-pointer transition-all duration-200 text-center backdrop-blur-md ${
            packaging === p.name
              ? "border-yellow-500 bg-yellow-50 shadow-lg scale-105"
              : "border-gray-200 bg-white/60 hover:shadow-md hover:scale-105"
          }`}
        >
          {/* Image */}
          <div className="flex justify-center items-center w-full h-44 sm:h-52 lg:h-56 overflow-hidden rounded-lg mb-3">
            <img
              src={p.img}
              alt={p.name}
              className="object-cover w-full h-full rounded-lg"
            />
          </div>

          {/* Text */}
          <div className="font-semibold text-gray-800 text-sm sm:text-base">
            {p.name}
          </div>
          <div className="text-sm text-yellow-600 mt-1">{p.price}</div>

          {/* Selected check */}
          {packaging === p.name && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-lg shadow">
              Selected
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
)}

            {/* STEP 6 */}
            {step === 6 && (
              <div>
                <h3 className="text-lg font-medium mb-4">
                  Include a Personalized Card
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium">From *</label>
                    <input
                      type="text"
                      value={card.from}
                      onChange={(e) =>
                        setCard({ ...card, from: e.target.value })
                      }
                      placeholder="Your name (required)"
                      className="w-full border rounded px-3 py-2 mt-1"
                    />
                    {!card.from && (
                      <p className="text-red-500 text-xs mt-1">
                        Required field
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium">
                      To (optional)
                    </label>
                    <input
                      type="text"
                      value={card.to}
                      onChange={(e) =>
                        setCard({ ...card, to: e.target.value })
                      }
                      placeholder="Recipient's name (optional)"
                      className="w-full border rounded px-3 py-2 mt-1"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              <button
                onClick={back}
                className="px-4 py-2 border rounded bg-white"
                disabled={step === 1}
              >
                Back
              </button>
              {step !== 6 && (
  <button
    onClick={next}
    className="px-4 py-2 rounded bg-yellow-500 hover:bg-yellow-600 text-white shadow"
  >
    Next
  </button>
)}
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col justify-baseline transition-all duration-300 " >
  {/* Header */}
  <div>
    <div className="px-5 py-4 border-b">
      <h4 className="text-lg font-semibold text-yellow-700 flex items-center gap-2">
        <span className="text-lg">🧾</span> Order Summary
      </h4>
    </div>

    {/* Summary Content */}
    {(cart.length > 0 ||
      steam ||
      incense ||
      fragrance ||
      packaging !== "Plastic Packaging" ||
      serviceType) && (
      <div className="p-5 text-sm space-y-3 border-t transition-all duration-300">
        {/* Service Type */}
        {serviceType && (
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Service Type</span>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-800">{serviceType}</span>
              <button
                onClick={() => setServiceType("")}
                className="text-red-500 hover:text-red-700 text-sm font-bold"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Garments */}
        {cart.length > 0 && (
          <div className="border-t pt-3">
            <h5 className="font-semibold text-gray-800 mb-2">Garments</h5>
            {cart.map((g) => (
              <div
                key={g.id}
                className="text-gray-700 py-2 border-b last:border-none"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-800">{g.name}</span>
                  <button
                    onClick={() =>
                      setCart((prev) => prev.filter((x) => x.id !== g.id))
                    }
                    className="text-red-500 hover:text-red-700 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setCart((prev) =>
                          prev.map((x) =>
                            x.id === g.id
                              ? { ...x, qty: Math.max(1, x.qty - 1) }
                              : x
                          )
                        )
                      }
                      className="w-6 h-6 flex items-center justify-center rounded bg-gray-200 hover:bg-yellow-300"
                    >
                      −
                    </button>
                    <span className="text-sm font-semibold w-5 text-center">
                      {g.qty}
                    </span>
                    <button
                      onClick={() =>
                        setCart((prev) =>
                          prev.map((x) =>
                            x.id === g.id ? { ...x, qty: x.qty + 1 } : x
                          )
                        )
                      }
                      className="w-6 h-6 flex items-center justify-center rounded bg-gray-200 hover:bg-yellow-300"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-medium text-gray-800">
                    {g.price * g.qty} QAR
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Extras */}
        {(steam ||
          incense ||
          fragrance ||
          packaging !== "Plastic Packaging") && (
          <div className="border-t pt-3 space-y-2 text-gray-700">
            {steam && (
              <div className="flex justify-between items-center">
                <span>Steam Finishing</span>
                <div className="flex items-center gap-2">
                  <span>+4 QAR</span>
                  <button
                    onClick={() => setSteam(false)}
                    className="text-red-500 hover:text-red-700 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}
            {incense && (
 
 


              <div className="flex justify-between items-center">
{/* 
  <p>Steam Finishing: {steam ? "Yes (+4 QAR)" : "No"}</p>
            <p>Incense (Oud): {incense ? "Yes" : "No"}</p> */}


                <span>Incense (Oud)</span>
                <div className="flex items-center gap-2">
                  <span>+0 QAR</span>
                  <button
                    onClick={() => setIncense(false)}
                    className="text-red-500 hover:text-red-700 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                
              </div>
            )}
           {fragrance && (
  <div className="flex justify-between items-center">
    <span>Fragrance ({fragrance})</span>
    <div className="flex items-center gap-2">
      <span>+5 QAR</span>
      <button
        onClick={() => setFragrance("")}
        className="text-red-500 hover:text-red-700 text-sm font-bold"
      >
        ✕
      </button>
    </div>
  </div>
)}

            {packaging !== "Plastic Packaging" && (
              <div className="flex justify-between items-center">
                <span>Packaging</span>
                <div className="flex items-center gap-2">
                  <span>{packaging}</span>
                  <button
                    onClick={() => setPackaging("Plastic Packaging")}
                    className="text-red-500 hover:text-red-700 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    )}
  </div>

  {/* Footer */}
  <div className={`${cart.length === 0 ? "border-t" : ""} transition-all`}>
    {/* Coupon Field */}
    <div className="p-5 border-t">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter coupon code"
          className="flex-1 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-yellow-400"
        />
        <button className="bg-yellow-400 hover:bg-yellow-500 text-white text-sm font-medium px-4 py-2 rounded-md">
          Apply
        </button>
      </div>
    </div>

    {/* Final Price */}
    <div className="bg-gray-50 px-5 py-4 border-t">
      <div className="flex justify-between text-base font-semibold">
        <span className="text-gray-700">Final Price</span>
        <span className="text-yellow-600">{finalTotal()} QAR</span>
      </div>
    </div>

    {/* Book Now Button */}
    <div
      className={`overflow-hidden transition-all duration-300 ${
        step === 6 && card.from.trim() ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <div className="px-5 py-4 border-t bg-white">
            <button
              onClick={handleBookNow}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg transition"
            >
              Book Now
            </button>
          </div>
    </div>
  </div>
</aside>

      </div>
    </div>

    {showAlert && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="fixed top-10 right-10 bg-red-500 text-white px-6 py-4 rounded-xl shadow-lg z-50"
        >
          ⚠️ Please confirm that you have no allergy to Oud before booking.
        </motion.div>
      )}
    
    
</>
    
  );
}
