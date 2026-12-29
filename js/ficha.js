// Datos de cada vehículo. La página se abre con ficha.html?v=opel-corsa
const vehiculos = {
    'fiat-500': { nombre: 'Fiat 500 Cabrio', foto: 'Fiat 500 Cabrio.webp', plazas: 4, puertas: 3, cambio: 'manual', maletas: 1, precio: 49 },
    'fiat-panda': { nombre: 'Fiat Panda', foto: 'Fiat Panda.webp', plazas: 4, puertas: 5, cambio: 'manual', maletas: 2, precio: 45 },
    'jeep-wrangler': { nombre: 'Jeep Wrangler', foto: 'Jeep Wrangler.webp', plazas: 4, puertas: 3, cambio: 'manual', maletas: 1, precio: 52 },
    'nissan-micra': { nombre: 'Nissan Micra', foto: 'Nissan Micra.webp', plazas: 5, puertas: 5, cambio: 'manual', maletas: 2, precio: 55 },
    'nissan-x-trail': { nombre: 'Nissan X-Trail', foto: 'Nissan X-trail Auto.webp', plazas: 5, puertas: 5, cambio: 'automático', maletas: 3, precio: 42 },
    'opel-corsa': { nombre: 'Opel Corsa', foto: 'Opel Corsa.webp', plazas: 5, puertas: 5, cambio: 'manual', maletas: 2, precio: 40 },
    'opel-zafira': { nombre: 'Opel Zafira', foto: 'Opel ZafiraSG.webp', plazas: 7, puertas: 5, cambio: 'manual', maletas: 2, precio: 43 },
    'nissan-primastar': { nombre: 'Nissan Primastar', foto: 'Nissan Primastar.webp', plazas: 9, puertas: 5, cambio: 'manual', maletas: 4, precio: 35 },
    'piaggio-beverly': { nombre: 'Piaggio Beverly 300cc', foto: 'Piaggio Beverly 300cc.webp', plazas: 2, puertas: 0, cambio: 'automático', maletas: 0, precio: 25 },
    'vespa-125': { nombre: 'Piaggio Vespa 125 LX', foto: 'Piaggio Vespa 125 LX.webp', plazas: 2, puertas: 0, cambio: 'automático', maletas: 0, precio: 30 }
}

const id = new URLSearchParams(location.search).get('v')
const vehiculo = Object.hasOwn(vehiculos, id) ? vehiculos[id] : vehiculos['fiat-panda']

// Escribe un dato y oculta la línea si no se aplica (una moto no tiene puertas)
function mostrar(campo, texto, visible = true) {
    const elemento = document.getElementById(campo)
    elemento.textContent = texto
    elemento.closest('p, h2').hidden = !visible
}

mostrar('nombre', vehiculo.nombre)
mostrar('plazas', `${vehiculo.plazas} plazas`)
mostrar('puertas', `${vehiculo.puertas} puertas`, vehiculo.puertas > 0)
mostrar('cambio', `Cambio ${vehiculo.cambio}`)
mostrar('maletas', vehiculo.maletas === 1 ? '1 maleta' : `${vehiculo.maletas} maletas`, vehiculo.maletas > 0)
mostrar('precio', `Desde ${vehiculo.precio} € por día`)

const foto = document.getElementById('foto')
foto.src = `img/${vehiculo.foto}`
foto.alt = vehiculo.nombre
document.title = `MustaCars - ${vehiculo.nombre}`
