import {Card,
    CardDescription,   
    CardHeader,
    CardTitle,} from '@/components/ui/card'

export default function Addentrega(){

    return <div>
      <Card className="w-full max-w-sm mx-auto shadow-md">
  <CardHeader>
    <CardTitle className='font-bold uppercase text-xs tracking-wider'>adicionar entrega</CardTitle>
    <CardDescription>
        <h2 className='font-bold text-foreground'> coloque o id da entrega</h2>
           <input className='className="w-full max-w-xs rounded-md border border-zinc-400 bg-background px-3 py-1.5 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"' type="text" />
           <h2 className='font-bold text-foreground'> coloque a trasportadora responsavel</h2>
           <input className='className="w-full max-w-xs rounded-md border border-zinc-400 bg-background px-3 py-1.5 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"' type="text" />
           <h2 className='font-bold text-foreground'> coloque o tempo estimado</h2>
           <p>em dias</p>
           <input className='className="w-full max-w-xs rounded-md border border-zinc-400 bg-background px-3 py-1.5 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"' type="text" />

    
    </CardDescription>

  </CardHeader>
  
</Card>
    </div>
}