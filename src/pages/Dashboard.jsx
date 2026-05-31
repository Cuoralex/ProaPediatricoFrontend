/* eslint-disable no-unused-vars */

import {
  Activity,
  Users,
  AlertTriangle,
  CheckCircle,
  Pill
} from "lucide-react";

import axios from "axios";

import StatCard from "../components/StatCard";

import {
  useEffect,
  useState
} from "react";

import { motion } from "framer-motion";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const alertStyles = {

  critical:
    "bg-destructive/10 border-destructive/30 text-destructive",

  warning:
    "bg-warning/10 border-warning/30 text-warning-foreground",

  success:
    "bg-success/10 border-success/30 text-success",
};

const Dashboard = () => {

  const [stats, setStats] =
    useState({});

  const [usageData, setUsageData] =
    useState([]);

  const [
    interventionData,
    setInterventionData
  ] = useState([]);

  const [recentAlerts, setRecentAlerts] =
    useState([]);

  const [serviceBreakdown, setServiceBreakdown] =
    useState([]);

  const [interventionTrend, setInterventionTrend] =
    useState([]);

  const loadDashboard = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:8080/api/indicators/dashboard"
        );

      const data =
        response.data;

      console.log(
        "Dashboard:",
        data
      );

      setUsageData(
        data.monthlyData || []
      );

      setServiceBreakdown(
        data.serviceBreakdown || []
      );

      setInterventionTrend(
        data.interventionTrend || []
      );

      setRecentAlerts(
        data.alerts || []
      );

      const trend =
        data.interventionTrend?.[0] || {};

      const pieChartData = [

        {
          name: "Escalar",
          value: trend.escalar || 0,
          color: "#f59e0b"
        },

        {
          name: "Desescalar",
          value: trend.desescalar || 0,
          color: "#22c55e"
        },

        {
          name: "Suspender",
          value: trend.suspender || 0,
          color: "#ef4444"
        },

        {
          name: "RAM",
          value: trend.ram || 0,
          color: "#3b82f6"
        }
      ];

      setInterventionData(
        pieChartData
      );

      const totalPacientes =
        (data.serviceBreakdown || [])
          .reduce(
            (acc, item) =>
              acc + (item.total || 0),
            0
          );

      const totalAdecuados =
        (data.serviceBreakdown || [])
          .reduce(
            (acc, item) =>
              acc + (item.adequate || 0),
            0
          );

      const totalInadecuados =
        (data.serviceBreakdown || [])
          .reduce(
            (acc, item) =>
              acc + (item.inadequate || 0),
            0
          );

      const totalIntervenciones =
        (data.serviceBreakdown || [])
          .reduce(
            (acc, item) =>
              acc + (item.interventions || 0),
            0
          );

      const porcentajeAdecuado =
        totalPacientes > 0

          ? (
              (totalAdecuados * 100)
              / totalPacientes
            ).toFixed(1)

          : 0;

      setStats({

        pacientesActivos:
          totalPacientes,

        usoAdecuado:
          porcentajeAdecuado,

        alertasPendientes:
          totalInadecuados,

        atbRestringidos:
          totalIntervenciones
      });

    } catch (error) {

      console.error(
        "Dashboard error:",
        error
      );
    }
  };

  useEffect(() => {

    const fetchDashboard = async () => {

      await loadDashboard();

    };

    fetchDashboard();

  }, []);

  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-2xl font-bold text-foreground">
          Dashboard PROA
        </h1>

        <p className="text-sm text-muted-foreground mt-1">
          Programa de Optimización de Antimicrobianos — Resumen operativo
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        <StatCard
          icon={Users}
          title="Pacientes Activos"
          value={
            stats.pacientesActivos || 0
          }
          subtitle="Con antimicrobianos"
          variant="default"
        />

        <StatCard
          icon={CheckCircle}
          title="Uso Adecuado"
          value={`${stats.usoAdecuado || 0}%`}
          trend={{
            value:
              stats.tendencia || 0,

            label:
              "vs mes anterior"
          }}
          variant="success"
        />

        <StatCard
          icon={AlertTriangle}
          title="Alertas Pendientes"
          value={
            stats.alertasPendientes || 0
          }
          subtitle="Requieren revisión"
          variant="warning"
        />

        <StatCard
          icon={Pill}
          title="ATB Restringidos"
          value={
            stats.atbRestringidos || 0
          }
          subtitle="Justificaciones activas"
          variant="critical"
        />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 8
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            delay: 0.1
          }}

          className="
            lg:col-span-2
            glass-card
            rounded-xl
            p-5
          "
        >

          <h3 className="text-sm font-semibold text-foreground mb-4">
            Uso de Antimicrobianos por Servicio
          </h3>

          <ResponsiveContainer
            width="100%"
            height={260}
          >
            
            <BarChart
              data={serviceBreakdown}
              barGap={4}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
              />

              <XAxis
                dataKey="service"
                tick={{
                  fontSize: 12,
                  fill:
                    "hsl(var(--muted-foreground))"
                }}
              />

              <YAxis
                tick={{
                  fontSize: 12,
                  fill:
                    "hsl(var(--muted-foreground))"
                }}
              />

              <Tooltip
                contentStyle={{
                  background:
                    "hsl(var(--card))",

                  border:
                    "1px solid hsl(var(--border))",

                  borderRadius: 8,

                  fontSize: 12
                }}
              />

              <Bar
                dataKey="adequate"
                fill="#22c55e"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="inadequate"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

          

        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 8
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            delay: 0.2
          }}

          className="
            glass-card
            rounded-xl
            p-5
          "
        >

          <h3 className="text-sm font-semibold text-foreground mb-4">
            Intervenciones del Mes
          </h3>

          <ResponsiveContainer
            width="100%"
            height={200}
          >

            <PieChart>

              <Pie
                data={interventionData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                paddingAngle={3}
              >

                {interventionData.map(
                  (entry, i) => (

                    <Cell
                      key={`${entry.name}-${i}`}
                      fill={entry.color}
                    />
                  )
                )}

              </Pie>

              <Tooltip
                contentStyle={{
                  background:
                    "hsl(var(--card))",

                  border:
                    "1px solid hsl(var(--border))",

                  borderRadius: 8,

                  fontSize: 12
                }}
              />

            </PieChart>

          </ResponsiveContainer>

          <div className="flex flex-wrap gap-3 mt-2">

            {interventionData.map(
              (item, i) => (

                <div
                  key={`${item.name}-${i}`}
                  className="
                    flex
                    items-center
                    gap-1.5
                  "
                >

                  <div
                    className="
                      w-2.5
                      h-2.5
                      rounded-full
                    "
                    style={{
                      background:
                        item.color
                    }}
                  />

                  <span className="
                    text-xs
                    text-muted-foreground
                  ">
                    {item.name}
                  </span>

                </div>
              )
            )}

          </div>

        </motion.div>

      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 8
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        transition={{
          delay: 0.3
        }}

        className="
          glass-card
          rounded-xl
          p-5
        "
      >

        <h3 className="
          text-sm
          font-semibold
          text-foreground
          mb-4
          flex
          items-center
          gap-2
        ">

          <Activity className="
            w-4
            h-4
            text-secondary
          " />

          Alertas Recientes

        </h3>

        <div className="space-y-2">

          {recentAlerts.map(
            (alert, i) => (

              <div
                key={`${alert.patient}-${i}`}

                className={`
                  flex
                  items-start
                  gap-3
                  p-3
                  rounded-lg
                  border
                  ${alertStyles[alert.type]}
                `}
              >

                <AlertTriangle className="
                  w-4
                  h-4
                  mt-0.5
                  flex-shrink-0
                " />

                <div>

                  <p className="
                    text-xs
                    font-semibold
                  ">
                    {alert.patient}
                  </p>

                  <p className="
                    text-xs
                    opacity-80
                  ">
                    {alert.message}
                  </p>

                </div>

              </div>
            )
          )}

        </div>

      </motion.div>

    </div>
  );
};

export default Dashboard;