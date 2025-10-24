import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaShoppingCart, FaCalendarAlt, FaUsers, FaDollarSign } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const demoReservations = [
  {
    id: 1,
    table: 5,
    date: "2025-10-25",
    time: "7:00 PM",
    guests: ["Shanto", "Farhin"],
    orders: [
      { item: "Chocolate Cake", quantity: 2, price: 5 },
      { item: "Pizza", quantity: 1, price: 12 },
    ],
  },
  {
    id: 2,
    table: 3,
    date: "2025-10-28",
    time: "8:00 PM",
    guests: ["Shanto"],
    orders: [{ item: "Strawberry Cake", quantity: 1, price: 6 }],
  },
];

const Account = ({ userEmail }) => {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const filtered = demoReservations.filter(res =>
      res.guests.some(guest => guest.toLowerCase() === "shanto")
    );
    setReservations(filtered);
  }, [userEmail]);

  const totalOrders = reservations.reduce((sum, r) => sum + r.orders.length, 0);
  const totalGuests = reservations.reduce((sum, r) => sum + r.guests.length, 0);
  const totalAmount = reservations.reduce(
    (sum, r) => sum + r.orders.reduce((s, o) => s + o.quantity * o.price, 0),
    0
  );

  const handlePayment = () => {
    alert("Redirecting to Nagad/Bkash...");
  };

  const handleClose = () => {
    navigate("/"); // Cross button click -> home page
  };

  return (
    <div className="min-h-screen bg-[#BDA0A2] p-4 pt-24 sm:p-6 sm:pt-32 md:pt-40">
      <motion.div
        className="max-w-5xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl p-4 sm:p-6 relative"
        initial={{ opacity: 0,}}
        animate={{ opacity: 1,}}
        transition={{ duration: 1 }}
      >
        {/* Cross Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-white text-2xl font-bold"
        >
          ✕
        </button>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">
          {userEmail} Account
        </h1>

        {/* Summary Cards - Responsive Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 mb-6">
          {[ 
            { icon: <FaCalendarAlt size={24} />, label: "Reservations", value: reservations.length, bg: "bg-[#2D1913]" },
            { icon: <FaUsers size={24} />, label: "Total Guests", value: totalGuests, bg: "bg-[#4B2D24]" },
            { icon: <FaShoppingCart size={24} />, label: "Total Orders", value: totalOrders, bg: "bg-[#6B4C3B]" },
            { icon: <FaDollarSign size={24} />, label: "Total Amount", value: `$${totalAmount.toFixed(2)}`, bg: "bg-[#8C6651]" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className={`flex items-center p-3 sm:p-4 ${item.bg} text-white rounded-xl`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="mr-2 sm:mr-3">{item.icon}</div>
              <div>
                <p className="text-xs sm:text-sm font-medium">{item.label}</p>
                <p className="text-lg sm:text-xl font-bold">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reservation Details */}
        {reservations.length === 0 ? (
          <p className="text-center text-gray-700 py-6">No reservations found.</p>
        ) : (
          reservations.map((res) => (
            <div key={res.id} className="mb-6 border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
              <h2 className="text-lg sm:text-xl font-semibold mb-2">
                Table {res.table} – {res.date} at {res.time}
              </h2>
              <p className="text-sm mb-3">
                <strong>Guests:</strong> {res.guests.join(", ")}
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border px-2 py-2 text-left">Item</th>
                      <th className="border px-2 py-2 text-center">Qty</th>
                      <th className="border px-2 py-2 text-right">Price</th>
                      <th className="border px-2 py-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {res.orders.map((order, i) => (
                      <tr key={i} className="border-b">
                        <td className="border px-2 py-2">{order.item}</td>
                        <td className="border px-2 py-2 text-center">{order.quantity}</td>
                        <td className="border px-2 py-2 text-right">${order.price.toFixed(2)}</td>
                        <td className="border px-2 py-2 text-right">${(order.price * order.quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}

        {/* Checkout Button */}
        <div className="mt-6 text-center sm:text-right">
          <motion.button
            className="w-full sm:w-auto bg-[#2D1913] text-white py-3 px-6 rounded-xl font-semibold hover:bg-[#4B2D24] transition shadow-md"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handlePayment}
          >
            Checkout / Pay Now
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Account;
