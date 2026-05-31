/* eslint-disable no-unused-vars */

import { useState } from "react";
import { motion } from "framer-motion";

import {
  Upload,
  FileSpreadsheet,
  CheckCircle,
  Filter,
  Trash2
} from "lucide-react";

import { Button } from "../components/ui/Button";

import { toast } from "sonner";

import api from "../services/api";

const DataUpload = () => {

  const [uploaded, setUploaded] =
    useState(false);

  const [processing, setProcessing] =
    useState(false);

  const [selectedFile, setSelectedFile] =
    useState(null);

  const [stats, setStats] = useState({

    imported: 0,

    duplicates: 0,

    filtered: 0

  });

  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);
  };

  const handleUpload = async () => {

    if (!selectedFile) {

      toast.error(
        "Selecciona un archivo Excel o CSV"
      );

      return;
    }

    try {

      setProcessing(true);

      const formData = new FormData();

      formData.append(
        "file",
        selectedFile
      );

      const response = await api.post(

        "/api/data/upload-atb",

        formData,

        {

          headers: {

            "Content-Type":
              "multipart/form-data"

          }

        }

      );

      console.log(
        "Respuesta backend:",
        response.data
      );

      if (!response.data.success) {

        toast.error(
          response.data.message ||
          "Error al procesar el archivo"
        );

        return;
      }

      setStats({

        imported:
          response.data.imported || 0,

        duplicates:
          response.data.duplicates || 0,

        filtered:
          response.data.filtered || 0

      });

      setUploaded(true);

      toast.success(
        "Reporte procesado exitosamente",
        {

          description:
            `${response.data.imported || 0} registros importados`

        }
      );

    } catch (error) {

      console.error(error);

      toast.error(

        error.response?.data ||

        "Error al procesar el archivo"

      );

    } finally {

      setProcessing(false);

    }
  };

  return (

    <div className="space-y-6">

      <div>

        <h1
          className="text-2xl font-bold text-foreground flex items-center gap-2"
        >

          <Upload
            className="w-6 h-6 text-secondary"
          />

          Carga de Datos

        </h1>

        <p
          className="text-sm text-muted-foreground mt-1"
        >

          Importación del Reporte ATB desde el sistema hospitalario

        </p>

      </div>

      <motion.div

        initial={{ opacity: 0, y: 8 }}

        animate={{ opacity: 1, y: 0 }}

        className="glass-card rounded-xl p-8"

      >

        {!uploaded ? (

          <div
            className="flex flex-col items-center text-center"
          >

            <label

              className="w-full max-w-md border-2 border-dashed border-border rounded-xl p-10 cursor-pointer hover:border-secondary/50 hover:bg-accent/30 transition-all"

            >

              {processing ? (

                <div className="space-y-3">

                  <div
                    className="w-10 h-10 border-3 border-secondary border-t-transparent rounded-full animate-spin mx-auto"
                  />

                  <p
                    className="text-sm font-medium text-foreground"
                  >

                    Procesando reporte...

                  </p>

                  <p
                    className="text-xs text-muted-foreground"
                  >

                    Analizando información clínica

                  </p>

                </div>

              ) : (

                <>

                  <FileSpreadsheet
                    className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3"
                  />

                  <p
                    className="text-sm font-medium text-foreground"
                  >

                    Arrastra tu archivo CSV/Excel aquí

                  </p>

                  <p
                    className="text-xs text-muted-foreground mt-1"
                  >

                    o haz clic para seleccionar

                  </p>

                  <p
                    className="text-[10px] text-muted-foreground mt-3"
                  >

                    Formatos aceptados:
                    .csv, .xlsx

                  </p>

                </>

              )}

              <input

                type="file"

                accept=".csv,.xlsx"

                className="hidden"

                onChange={handleFileChange}

              />

            </label>

            {selectedFile && (

              <div
                className="mt-4 space-y-2"
              >

                <p
                  className="text-sm font-medium text-foreground"
                >

                  Archivo seleccionado:

                </p>

                <p
                  className="text-xs text-muted-foreground"
                >

                  {selectedFile.name}

                </p>

                <Button

                  onClick={handleUpload}

                  disabled={processing}

                >

                  Procesar Archivo

                </Button>

              </div>

            )}

          </div>

        ) : (

          <div className="space-y-4">

            <div
              className="flex items-center gap-3 p-4 rounded-lg bg-success/10 border border-success/30"
            >

              <CheckCircle
                className="w-5 h-5 text-success"
              />

              <div>

                <p
                  className="text-sm font-semibold text-success"
                >

                  Importación Completada

                </p>

                <p
                  className="text-xs text-muted-foreground"
                >

                  Archivo procesado correctamente

                </p>

              </div>

            </div>

            <div
              className="grid grid-cols-3 gap-3"
            >

              <div
                className="p-4 rounded-lg bg-muted/50 text-center"
              >

                <p
                  className="text-2xl font-bold text-foreground"
                >

                  {stats.imported}

                </p>

                <p
                  className="text-xs text-muted-foreground"
                >

                  Registros importados

                </p>

              </div>

              <div
                className="p-4 rounded-lg bg-muted/50 text-center"
              >

                <div
                  className="flex items-center justify-center gap-1.5"
                >

                  <Trash2
                    className="w-3.5 h-3.5 text-warning"
                  />

                  <p
                    className="text-2xl font-bold text-foreground"
                  >

                    {stats.duplicates}

                  </p>

                </div>

                <p
                  className="text-xs text-muted-foreground"
                >

                  Duplicados eliminados

                </p>

              </div>

              <div
                className="p-4 rounded-lg bg-muted/50 text-center"
              >

                <div
                  className="flex items-center justify-center gap-1.5"
                >

                  <Filter
                    className="w-3.5 h-3.5 text-secondary"
                  />

                  <p
                    className="text-2xl font-bold text-foreground"
                  >

                    {stats.filtered}

                  </p>

                </div>

                <p
                  className="text-xs text-muted-foreground"
                >

                  Registros filtrados

                </p>

              </div>

            </div>

            <Button

              variant="outline"

              onClick={() => {

                setUploaded(false);

                setSelectedFile(null);

              }}

            >

              Cargar Nuevo Reporte

            </Button>

          </div>

        )}

      </motion.div>

      <motion.div

        initial={{ opacity: 0, y: 8 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ delay: 0.1 }}

        className="glass-card rounded-xl p-5"

      >

        <h3
          className="text-sm font-semibold text-foreground mb-3"
        >

          Filtros Automáticos Aplicados

        </h3>

        <ul
          className="space-y-2 text-xs text-muted-foreground"
        >

          <li className="flex items-center gap-2">

            <CheckCircle
              className="w-3.5 h-3.5 text-success"
            />

            Eliminación de medicamentos tópicos

          </li>

          <li className="flex items-center gap-2">

            <CheckCircle
              className="w-3.5 h-3.5 text-success"
            />

            Eliminación de preparaciones óticas

          </li>

          <li className="flex items-center gap-2">

            <CheckCircle
              className="w-3.5 h-3.5 text-success"
            />

            Deduplicación automática

          </li>

          <li className="flex items-center gap-2">

            <CheckCircle
              className="w-3.5 h-3.5 text-success"
            />

            Validación de campos obligatorios

          </li>

        </ul>

      </motion.div>

    </div>

  );

};

export default DataUpload;