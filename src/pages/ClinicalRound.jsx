/* eslint-disable no-unused-vars */

import { useEffect, useState } from "react";

import axios from "axios";

import {
  Filter,
  Search,
  AlertTriangle
} from "lucide-react";

import { Input } from "../components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "../components/ui/select";

import { Badge } from "../components/ui/badge";

import { Button } from "../components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "../components/ui/table";

const estadoBadge = {

  activo:
    "bg-success/10 text-success border-success/30",

  alerta:
    "bg-destructive/10 text-destructive border-destructive/30 animate-pulse-alert",

  revision:
    "bg-warning/10 text-warning-foreground border-warning/30",
};

const ClinicalRound = () => {


  const [patients, setPatients] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [serviceFilter, setServiceFilter] =
    useState("all");

  const [clinicalRounds, setClinicalRounds] = useState([]);

  const loadPatients = async () => {

    try {

      const response =
        await axios.get(
          "http://localhost:8080/api/clinical-round"
        );

      console.log(
        "Clinical Round:",
        response.data
      );

      console.log(
        "Primer registro:",
        response.data[0]
      );

      setPatients(
        response.data || []
      );

    } catch (error) {

      console.error(
        "Error loading patients:",
        error
      );
    }
  };

  useEffect(() => {

    const fetchPatients = async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:8080/api/rounds/all"
          );

        console.log(
          "Clinical Round:",
          response.data
        );

        setPatients(
          response.data || []
        );

      } catch (error) {

        console.error(
          "Error loading patients:",
          error
        );
      }
    };

    fetchPatients();

  }, []);

  const getServiceGroup = (servicio) => {

  if (!servicio) return "OTROS";

  const s =
    servicio.toUpperCase();

  if (s.includes("UCI"))
    return "UCI";

  if (s.includes("UCE"))
    return "UCE";

  if (s.includes("AISL"))
    return "AISLAMIENTO";

  if (s.startsWith("5"))
    return "PISO 5";

  if (s.startsWith("6"))
    return "PISO 6";

  if (s.startsWith("7"))
    return "PISO 7";

  return "OTROS";
};

  const filtered =
    patients.filter((p) => {

      const nombre =
        (p.nombre || "")
          .toLowerCase();

      const servicio =
        (p.servicio || "")
          .toLowerCase();

      const medicamento =
        (p.medicamento || "")
          .toLowerCase();

      const searchText =
        search.toLowerCase();

      const matchSearch =

        nombre.includes(searchText)

        ||

        servicio.includes(searchText)

        ||

        medicamento.includes(searchText);

      const matchService =

        serviceFilter === "all"

        ||

        getServiceGroup(
          p.servicio
        ) === serviceFilter;

      return (
        matchSearch &&
        matchService
      );
    });

  return (

    <div className="space-y-6">

      <div>

        <h1 className="text-2xl font-bold text-foreground">
          Ronda Clínica
        </h1>

        <p className="text-sm text-muted-foreground mt-1">
          Formato de seguimiento de antimicrobianos
        </p>

      </div>

      <div className="glass-card rounded-xl p-4 flex flex-wrap gap-3 items-center">

        <div className="relative flex-1 min-w-[200px]">

          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />

          <Input
            placeholder="Buscar paciente, servicio o medicamento..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="pl-9 bg-background"
          />

        </div>

        <div className="flex items-center gap-2">

          <Filter className="w-4 h-4 text-muted-foreground" />

          <Select
            value={serviceFilter}
            onValueChange={setServiceFilter}
          >

            <SelectTrigger className="w-[180px] bg-background">

              <SelectValue placeholder="Servicio" />

            </SelectTrigger>

            <SelectContent>

              <SelectItem value="all">
                Todos
              </SelectItem>

              <SelectItem value="UCI">
                UCI
              </SelectItem>

              <SelectItem value="UCE">
                UCE
              </SelectItem>

              <SelectItem value="AISLAMIENTO">
                Aislamiento
              </SelectItem>

              <SelectItem value="PISO 5">
                Piso 5
              </SelectItem>

              <SelectItem value="PISO 6">
                Piso 6
              </SelectItem>

              <SelectItem value="PISO 7">
                Piso 7
              </SelectItem>

            </SelectContent>

          </Select>

        </div>

      </div>

      <div className="glass-card rounded-xl overflow-hidden">

        <Table>

          <TableHeader>

            <TableRow className="bg-muted/50">

              <TableHead className="text-xs font-semibold">
                Servicio
              </TableHead>

              <TableHead className="text-xs font-semibold">
                Paciente
              </TableHead>

              <TableHead className="text-xs font-semibold">
                Medicamento
              </TableHead>

              <TableHead className="text-xs font-semibold">
                Dosis
              </TableHead>

              <TableHead className="text-xs font-semibold">
                Frecuencia
              </TableHead>

              <TableHead className="text-xs font-semibold">
                Estado
              </TableHead>

              <TableHead className="text-xs font-semibold">
                Intervenciones
              </TableHead>

            </TableRow>

          </TableHeader>

          <TableBody>

            {filtered.length > 0 ? (

              filtered.map((p, index) => {

                const estado =

                  p.suspender
                    ? "alerta"
                    : "activo";

                return (

                  <TableRow
                    key={index}
                    className="hover:bg-muted/30 transition-colors"
                  >

                    <TableCell className="font-semibold">

                      {p.servicio || "-"}

                    </TableCell>

                    <TableCell className="text-sm font-medium">

                      {p.nombre || "-"}

                    </TableCell>

                    <TableCell>

                      <span className="text-sm">

                        {p.medicamento || "-"}

                      </span>

                      {[
                        "Meropenem",
                        "Vancomicina"
                      ].includes(
                        p.medicamento
                      ) && (

                        <AlertTriangle className="inline w-3.5 h-3.5 ml-1.5 text-warning" />

                      )}

                    </TableCell>

                    <TableCell className="font-mono text-xs">

                      {p.dosis || "-"}

                    </TableCell>

                    <TableCell className="text-xs">

                      {p.frecuencia || "-"}

                    </TableCell>

                    <TableCell>

                      <Badge
                        variant="outline"
                        className={`text-[10px] ${estadoBadge[estado]}`}
                      >

                        {estado === "activo"
                          ? "Activo"
                          : "Alerta"}

                      </Badge>

                    </TableCell>

                    <TableCell>

                      <div className="flex gap-1 flex-wrap">

                        {p.desescalar && (

                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-[10px] px-2 hover:bg-success/10 hover:text-success"
                          >
                            Desescalar
                          </Button>

                        )}

                        {p.suspender && (

                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-[10px] px-2 hover:bg-destructive/10 hover:text-destructive"
                          >
                            Suspender
                          </Button>

                        )}

                        {p.ram && (

                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-[10px] px-2 hover:bg-warning/10"
                          >
                            RAM
                          </Button>

                        )}

                        {p.escalar && (

                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 text-[10px] px-2"
                          >
                            Escalar
                          </Button>

                        )}

                      </div>

                    </TableCell>

                  </TableRow>
                );
              })

            ) : (

              <TableRow>

                <TableCell
                  colSpan={7}
                  className="text-center py-10 text-muted-foreground"
                >

                  No hay datos cargados

                </TableCell>

              </TableRow>

            )}

          </TableBody>

        </Table>

      </div>

    </div>
  );
};

export default ClinicalRound;