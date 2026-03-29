import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import API_BASE_URL from "../config";
import { motion } from "framer-motion";

const AdminPanel = () => {
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("reservations");

  const token = localStorage.getItem("token");

  const fetchReservations = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/admin/reservations`, {
        headers: { Authorization: token }
      });
      setReservations(res.data);
    } catch (error) {
      console.error("Error fetching reservations", error);
    }
  }, [token]);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/orders`, {
        headers: { Authorization: token }
      });
      setOrders(res.data);
    } catch (error) {
      console.error("Error fetching orders", error);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchReservations();
      fetchOrders();
    }
  }, [token, fetchReservations, fetchOrders]);

  const updateReservationStatus = async (id, status) => {
    try {
      await axios.put(`${API_BASE_URL}/api/admin/reservation/${id}`, { status }, {
        headers: { Authorization: token }
      });
      fetchReservations();
    } catch (error) {
      console.error("Error updating status", error);
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await axios.put(`${API_BASE_URL}/api/admin/order/${id}`, { status }, {
        headers: { Authorization: token }
      });
      fetchOrders();
    } catch (error) {
      console.error("Error updating order status", error);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-xl rounded-[2rem] p-8 shadow-xl border border-white/40"
      >
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Admin Dashboard
          </h1>
          <div className="flex gap-4">
            <div className="bg-red-50 px-4 py-2 rounded-xl border border-red-100 shadow-sm flex flex-col items-center">
              <span className="text-sm font-semibold text-red-600">Total Bookings</span>
              <span className="text-xl font-bold text-red-700">{reservations.length}</span>
            </div>
            <div className="bg-orange-50 px-4 py-2 rounded-xl border border-orange-100 shadow-sm flex flex-col items-center">
              <span className="text-sm font-semibold text-orange-600">Total Orders</span>
              <span className="text-xl font-bold text-orange-700">{orders.length}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("reservations")}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              activeTab === "reservations"
                ? "bg-red-500 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Reservations
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              activeTab === "orders"
                ? "bg-red-500 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Orders
          </button>
        </div>

        {activeTab === "reservations" && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reservations.length === 0 ? (
              <p className="text-gray-500 text-lg">No reservations found.</p>
            ) : (
              reservations.map((item) => (
                <div
                  key={item._id}
                  className="bg-white/80 border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-800">{item.name || "N/A"}</h3>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${
                          item.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : item.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600 mb-6">
                      <p><span className="font-semibold text-gray-800">Phone:</span> {item.phone}</p>
                      <p><span className="font-semibold text-gray-800">Date:</span> {item.date}</p>
                      <p><span className="font-semibold text-gray-800">Time:</span> {item.time}</p>
                      <p><span className="font-semibold text-gray-800">Guests:</span> {item.guests || "N/A"}</p>
                    </div>
                  </div>

                  {item.status === "pending" && (
                    <div className="flex gap-3 mt-4">
                      <button
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-xl transition-all"
                        onClick={() => updateReservationStatus(item._id, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-xl transition-all"
                        onClick={() => updateReservationStatus(item._id, "rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orders.length === 0 ? (
              <p className="text-gray-500 text-lg">No orders found.</p>
            ) : (
              orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white/80 border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-800">{order.customerName || "Walk-in Customer"}</h3>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                        {order.status || "Pending"}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <p><span className="font-semibold text-gray-800">Type:</span> {order.orderType}</p>
                      <p><span className="font-semibold text-gray-800">Total:</span> ${order.totalAmount?.toFixed(2)}</p>
                      <div>
                        <span className="font-semibold text-gray-800">Items:</span>
                        <ul className="list-disc list-inside ml-2 mt-1">
                          {order.items?.map((item, i) => (
                            <li key={i}>{item.quantity}x {item.name}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {(!order.status || order.status === "Preparing Cuisine") && (
                    <div className="flex gap-3 mt-4">
                      <button
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-xl transition-all"
                        onClick={() => updateOrderStatus(order._id, "Ready")}
                      >
                        Mark Ready
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminPanel;
