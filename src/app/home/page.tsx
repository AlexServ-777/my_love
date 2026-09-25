import { Suspense } from "react";
import Cita from "./content";

export default function Page() {
  return (
    <Suspense fallback={
      <div>
        cargand...
      </div>}>
      <Cita />
    </Suspense>
  )
}