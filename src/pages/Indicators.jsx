/* eslint-disable no-unused-vars */

import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import { BarChart3, TrendingUp } from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

import api from "@/services/api";

export default function Indicators() {
  const [monthlyData, setMonthlyData] = useState([]);

  const [interventionTrend, setInterventionTrend] = useState([]);

  const [serviceBreakdown, setServiceBreakdown] = useState([]);

  const [loading, setLoading] = useState(true);

  const chartStyle = {
    background: "hsl(var(--card))",

    border: "1px solid hsl(var(--border))",

    borderRadius: 8,

    fontSize: 12,
  };

  const loadIndicators = async () => {
    try {
      setLoading(true);

      const response = await api.get("/api/indicators/dashboard");

      console.log("Indicadores:", response.data);

      setMonthlyData(
        Array.isArray(response.data?.monthlyData)
          ? response.data.monthlyData
          : [],
      );

      setInterventionTrend(
        Array.isArray(response.data?.interventionTrend)
          ? response.data.interventionTrend
          : [],
      );

      setServiceBreakdown(
        Array.isArray(response.data?.serviceBreakdown)
          ? response.data.serviceBreakdown
          : [],
      );
    } catch (error) {
      console.error("Error cargando indicadores:", error);

      setMonthlyData([]);

      setInterventionTrend([]);

      setServiceBreakdown([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIndicators();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-secondary" />
          Indicadores PROA
        </h1>

        <p className="text-sm text-muted-foreground mt-1">
          Consolidado mensual de uso de antimicrobianos e intervenciones
        </p>
      </div>

      {loading ? (
        <div className="glass-card rounded-xl p-10 text-center">
          <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto" />

          <p className="text-sm text-muted-foreground mt-4">
            Cargando indicadores...
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-xl p-5"
            >
              <h3 className="text-sm font-semibold text-foreground mb-4">
                % Uso Adecuado vs Inadecuado (Mensual)
              </h3>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Bar
                    dataKey="adequate"
                    fill="#22c55e"
                  />

                  <Bar
                    dataKey="inadequate"
                    fill="#ef4444"
                  />

                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card rounded-xl p-5"
            >
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-secondary" />
                Tendencia de Intervenciones
              </h3>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={interventionTrend}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Line
                    type="monotone"
                    dataKey="desescalar"
                    stroke="#22c55e"
                  />

                  <Line
                    type="monotone"
                    dataKey="escalar"
                    stroke="#f59e0b"
                  />

                  <Line
                    type="monotone"
                    dataKey="ram"
                    stroke="#3b82f6"
                  />

                  <Line
                    type="monotone"
                    dataKey="suspender"
                    stroke="#ef4444"
                  />

                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Desglose por Servicio
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">Servicio</th>

                    <th className="text-right py-3 px-4">Total</th>

                    <th className="text-right py-3 px-4">Adecuado</th>

                    <th className="text-right py-3 px-4">Inadecuado</th>

                    <th className="text-right py-3 px-4">% Adecuado</th>

                    <th className="text-right py-3 px-4">Intervenciones</th>
                  </tr>
                </thead>

                <tbody>
                  {serviceBreakdown.map((s, index) => {

                    const total =
                      Number(s.total || 0);

                    const adecuado =
                      Number(
                        s.adequate || 0
                      );

                    const inadecuado =
                      Number(
                        s.inadequate || 0
                      );

                    const porcentaje =
                      total > 0
                        ? (
                            (adecuado * 100) /
                            total
                          ).toFixed(1)
                        : "0.0";

                    return (
                      <tr
                        key={index}
                        className="border-b border-border/50"
                      >

                        <td className="py-3 px-4 font-semibold">
                          {s.service}
                        </td>

                        <td className="text-right py-3 px-4">
                          {total}
                        </td>

                        <td className="text-right py-3 px-4 text-success">
                          {adecuado}
                        </td>

                        <td className="text-right py-3 px-4 text-destructive">
                          {inadecuado}
                        </td>

                        <td className="text-right py-3 px-4 font-bold">
                          {porcentaje}%
                        </td>

                        <td className="text-right py-3 px-4">
                          {s.interventions || 0}
                        </td>

                      </tr>
                    );

                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
