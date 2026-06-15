import { Button } from "@/components/ui/button";
import { PlusCircle, Trash2 } from "lucide-react"; // Opcional: ícones deixam o visual incrível

export function Header() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-background border-b border-border shadow-sm">
      {/* Lado Esquerdo: Título ou Logo da Dashboard */}
      <div className="flex items-center space-x-2">
        <span className="text-xl font-bold tracking-tight text-foreground">
          <span className="text-primary">dashboard</span>
        </span>
      </div>

      {/* Lado Direito: Ações / Botões */}
      <div className="flex items-center gap-3">
        {/* Botão Adicionar */}
        <a href="/app/dashboard/adiconarEntrega">
          <Button className="flex items-center gap-2">
            <PlusCircle className="h-4 w-4" />
            Adicionar Entrega
          </Button>
        </a>

        {/* Botão Remover */}
        <a href="/app/dashboard/removerEntrega">
          <Button variant="destructive" className="flex items-center gap-2">
            <Trash2 className="h-4 w-4" />
            Remover Entrega
          </Button>
        </a>
      </div>
    </nav>
  );
}