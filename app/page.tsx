'use client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const dadosEntregas = [{},{},{},];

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
              <TableRow key={}>
                <TableCell className="font-medium">{}</TableCell>
                <TableCell>{}</TableCell>
                <TableCell>{}</TableCell>
                <TableCell>{}</TableCell>
                <TableCell className="text-right">{}</TableCell>
              </TableRow>
            ))}
          </TableBody>
       
        </Table>
        
      </div>
    </div>
  );
}
