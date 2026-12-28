import "server-only";
import { createPool, type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

export type Cita = { id: number; nombre: string; plan: string; regalo: string; creadaEn: string };
export type NuevaCita = Omit<Cita, "id" | "creadaEn">;

type CitaRow = Cita & RowDataPacket;
let pool: Pool | undefined;
let schemaReady: Promise<void> | undefined;

function getPool() {
  if (pool) return pool;
  const { MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE, MYSQL_SSL } = process.env;
  if (!MYSQL_HOST || !MYSQL_USER || !MYSQL_DATABASE) throw new Error("Faltan MYSQL_HOST, MYSQL_USER o MYSQL_DATABASE en las variables de entorno.");
  pool = createPool({ host: MYSQL_HOST, port: Number(MYSQL_PORT || 3306), user: MYSQL_USER, password: MYSQL_PASSWORD, database: MYSQL_DATABASE, waitForConnections: true, connectionLimit: 5, ssl: MYSQL_SSL === "true" ? { rejectUnauthorized: false } : undefined });
  return pool;
}

async function ensureSchema() {
  if (!schemaReady) schemaReady = getPool().query("CREATE TABLE IF NOT EXISTS citas (id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(120) NOT NULL, plan VARCHAR(120) NOT NULL, regalo VARCHAR(120) NOT NULL, creada_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)").then(() => undefined);
  return schemaReady;
}

export async function crearCita({ nombre, plan, regalo }: NuevaCita): Promise<ResultSetHeader> {
  await ensureSchema();
  const [result] = await getPool().execute<ResultSetHeader>("INSERT INTO citas (nombre, plan, regalo) VALUES (?, ?, ?)", [nombre, plan, regalo]);
  return result;
}

export async function obtenerCitas(): Promise<Cita[]> {
  await ensureSchema();
  const [rows] = await getPool().query<CitaRow[]>("SELECT id, nombre, plan, regalo, DATE_FORMAT(creada_en, '%Y-%m-%d %H:%i:%s') AS creadaEn FROM citas ORDER BY id DESC");
  return rows.map(({ id, nombre, plan, regalo, creadaEn }) => ({ id, nombre, plan, regalo, creadaEn }));
}
