import Input from "../ui/Input";

interface FiltrosRefugiosProps{
    busqueda: string;
    localidad: string;
    cambiarBusqueda: (valor: string) => void;
    cambiarLocalidad: (valor: string) => void;
}

export default function FiltrosRefugios({
    busqueda,
    localidad,
    cambiarBusqueda,
    cambiarLocalidad
}: FiltrosRefugiosProps){
    return(
        <div className="refugios-filtros">
            <Input
                label="Buscar por nombre"
                placeholder="Ingresá el nombre del refugio"
                value={busqueda}
                onChange={(e) => cambiarBusqueda(e.target.value)}
            />

            <Input
                label="Localidad"
                placeholder="Ej.: Bahía Blanca"
                value={localidad}
                onChange={(e) => cambiarLocalidad(e.target.value)}
            />
        </div>        
    );
}