import CitasDashboard from "./components/citas-dashboard";
import { obtenerCitas } from "@/lib/citas-repository";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default function AdminPage() { return <CitasDashboard citas={obtenerCitas()} />; }
