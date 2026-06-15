import {
    Table,
    TableHeader,
    TableBody,
    TableHead,
    TableRow,
    TableCell,
} from "@/components/ui/table"

 export default function DashboardTable() {
  
        return (
         
          <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
            
        
            <div className="rounded-xl border border-border bg-card text-card-foreground shadow-lg p-6 max-w-5xl w-full transition-all">
              
             
              <div className="mb-4">
                <h2 className="text-xl font-semibold tracking-tight">Status de Entregas</h2>
                <p className="text-sm text-muted-foreground">Gerenciamento e prazos das transportadoras.</p>
              </div>
      
              <div className="rounded-lg border overflow-hidden">
                <Table>
                 
                  <TableHeader className="bg-muted/60">
                    <TableRow>
                      <TableHead className="w-[140px] font-bold text-foreground">ID da entrega</TableHead>
                      <TableHead className="font-bold text-foreground">Transportadora responsável</TableHead>
                      <TableHead className="w-[150px] font-bold text-center text-foreground">Dias previstos</TableHead>
                      <TableHead className="w-[150px] font-bold text-right text-foreground">Dias reais</TableHead>
                    </TableRow>
                  </TableHeader>
                  
                  <TableBody>
                    
                    <TableRow className="hover:bg-muted/50 transition-colors">
                      <TableCell className="font-mono font-medium text-primary">#ENT-4829</TableCell>
                      <TableCell className="font-medium"></TableCell>
                      <TableCell className="text-center text-muted-foreground"></TableCell>
                      <TableCell className="text-right font-semibold text-emerald-600 dark:text-emerald-400"> (No prazo)</TableCell>
                    </TableRow>
                    
                    <TableRow className="hover:bg-muted/50 transition-colors">
                      <TableCell className="font-mono font-medium text-primary"></TableCell>
                      <TableCell className="font-medium"></TableCell>
                      <TableCell className="text-center text-muted-foreground"></TableCell>
                      <TableCell className="text-right font-semibold text-amber-500"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
      
            </div>
          </div>
        );
      }