const baratos = talleres.filter((p) => p.precio < 75000);

baratos.forEach((p) => console.log(`${p.nombre}: ${enColones(p.precio)}`));

console.log(`Económicos: ${baratos.length}`);

const conMatriculas = talleres.map((p) => conMatricula(p.precio));

console.log(`conMatricula: ${conMatriculas.join(" • ")}`);