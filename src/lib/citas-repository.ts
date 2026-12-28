import "server-only";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

export type Cita = { id: number; nombre: string; plan: string; regalo: string; creadaEn: string };
export type NuevaCita = Omit<Cita, "id" | "creadaEn">;

let database: DatabaseSync | undefined;

function getDatabase() {
  if (database) return database;
  const dataDirectory = join(process.cwd(), "data");
  mkdirSync(dataDirectory, { recursive: true });
  database = new DatabaseSync(join(dataDirectory, "citas.sqlite"));
  database.exec("CREATE TABLE IF NOT EXISTS citas (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL, plan TEXT NOT NULL, regalo TEXT NOT NULL, creada_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)");
  return database;
}

export function crearCita({ nombre, plan, regalo }: NuevaCita) {
  return Number(getDatabase().prepare("INSERT INTO citas (nombre, plan, regalo) VALUES (?, ?, ?)").run(nombre, plan, regalo).lastInsertRowid);
}

export function obtenerCitas(): Cita[] {
  return getDatabase().prepare("SELECT id, nombre, plan, regalo, creada_en AS creadaEn FROM citas ORDER BY id DESC").all<Cita>();
}
