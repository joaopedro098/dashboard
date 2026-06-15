'use client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Entrega {
  id: string
  transportadora: string
  regiao: string
  diaPrevisto: string
  diaReal: string
}

const dadosEntregas: Entrega[] = [
  {
    id: "ENT001",
    transportadora: "Sedex",
    regiao: "São Paulo",
    diaPrevisto: "2025-01-15",
    diaReal: "2025-01-14"
  },
  {
    id: "ENT002",
    transportadora: "PAC",
    regiao: "Rio de Janeiro",
    diaPrevisto: "2025-01-16",
    diaReal: "2025-01-16"
  },
  {
    id: "ENT003",
    transportadora: "Loggi",
    regiao: "Minas Gerais",
    diaPrevisto: "2025-01-17",
    diaReal: "-"
  }
]

export default function Home() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Controle de Entregas</h1>
      
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID Entrega</TableHead>
              <TableHead>Transportadora</TableHead>
              <TableHead>Região</TableHead>
              <TableHead>Dia Previsto</TableHead>
              <TableHead className="text-right">Dia Real</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dadosEntregas.map((entrega) => (
              <TableRow key={entrega.id}>
                <TableCell className="font-medium">{entrega.id}</TableCell>
                <TableCell>{entrega.transportadora}</TableCell>
                <TableCell>{entrega.regiao}</TableCell>
                <TableCell>{entrega.diaPrevisto}</TableCell>
                <TableCell className="text-right">{entrega.diaReal}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}