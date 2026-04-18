const alumnos = [
    { nombre: "Ignacio", nota: 8 },
    { nombre: "María", nota: 6 },
    { nombre: "Pedro", nota: 9 }
]
let mejores = [0]
for (let i = 1; i < alumnos.length; i++) {
    if (alumnos[i].nota > alumnos[mejores[0]].nota) {
        mejores = [i]
    } else if (alumnos[i].nota === alumnos[mejores[0]].nota) {
        mejores.push(i)
    }
}
console.log("Los mejores alumnos son:")
for (let i = 0; i < mejores.length; i++) {
    console.log(alumnos[mejores[i]].nombre)
}