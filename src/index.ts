//Tipos Blud
type Lugar = {
    id: number;
    nombre: string;
    tipo: string;
    peligro: number;
}

type Personaje = {
    id: number;
    nombre: string;
    fuerza: number;
    aliado: boolean;
}

type Objeto = {
    id: number;
    nombre: string;
    poder: number;
    categoria: string;
}
type Cat = {
    arma: number;
    herramienta : number;
    magico: number;

}

//Datos BLud
const lugares: Lugar[] = [
    { id: 1, nombre: "Bosque Misterioso", tipo: "bosque", peligro: 2 },
    { id: 2, nombre: "Cueva Oscura", tipo: "cueva", peligro: 5 },
    { id: 3, nombre: "Castillo Abandonado", tipo: "castillo", peligro: 4 }
];

const personajes: Personaje[] = [
    { id: 1, nombre: "Guardián", fuerza: 8, aliado: false },
    { id: 2, nombre: "Sabio", fuerza: 2, aliado: true },
    { id: 3, nombre: "Bandido", fuerza: 6, aliado: false }
];

const objetos: Objeto[] = [
    { id: 1, nombre: "Espada", poder: 5, categoria: "arma" },
    { id: 2, nombre: "Antorcha", poder: 1, categoria: "herramienta" },
    { id: 3, nombre: "Amuleto", poder: 3, categoria: "mágico" },
    { id: 4, nombre: "Escudo", poder: 4, categoria: "arma" }
];


//For Each blud
const listarLugares: () => void = () => {
    lugares.forEach(l => {
        console.log( l.nombre,l.peligro);
    })
}


//Filter Blud
const BuscarPersonajes:(nombre:string)=> void = (nombre:string) =>{
    const resultado = personajes.filter(p=>p.nombre ===nombre);
    if(resultado.length > 0){
        console.log( resultado );
    }

}



//Inventario con Frases blud
const inventarioConFrases: () => string[] = () => {
    return objetos.map(o => o.nombre + "  " + o.poder + "  " +o.categoria );
}



//I aint got a fuckin clue blud
const agruparObjetosPorCategoria : () => Cat= () => {
    return objetos.reduce<Cat>(
        (acc, obj) => {
            if (obj.categoria === "arma") acc.arma += obj.poder;
            else if (obj.categoria === "herramienta") acc.herramienta +=obj.poder;
            else if (obj.categoria === "mágico") acc.magico +=obj.poder;// why the fuck is their accents
            return acc;
        },
        { arma: 0, herramienta: 0, magico: 0 }
    );
};


const poderTotalInventario: () => number = () => {
    return objetos.reduce((total, obj)=> total + obj.poder, 0);
};


const main: () => void = (): void => {
    const opcion: number = 4; // Cambia este número (1–5) para probar

    switch (opcion) {
        case 1:
            listarLugares();
            break;
        case 2: {
            const nombreBuscado: string = "Sabio"; // Cambia el nombre para probar
            BuscarPersonajes(nombreBuscado);
            break;
        }
        case 3:
            console.log(inventarioConFrases());
            break;
        case 4:
            console.log(agruparObjetosPorCategoria());
            break;
        case 5:
            console.log("Poder total:", poderTotalInventario());
            break;
        default:
            console.log("Opción no válida.");
    }
};

main();

