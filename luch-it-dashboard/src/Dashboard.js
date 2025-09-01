import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Янв', deals: 40, revenue: 240000 },
  { name: 'Фев', deals: 35, revenue: 210000 },
  { name: 'Мар', deals: 50, revenue: 300000 },
];

export default function Dashboard() {
  const [period, setPeriod] = useState('month');

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-gray-900 mb-8"
      >
        LUCH-IT CRM Dashboard
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500">Количество сделок</h2>
          <p className="text-2xl font-semibold">125</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500">Конверсия</h2>
          <p className="text-2xl font-semibold">23%</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-gray-500">Выручка</h2>
          <p className="text-2xl font-semibold">1.2 млн ₽</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Динамика продаж</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}