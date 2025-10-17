import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useProductStore = defineStore('productStore', () => {
  const productos = ref([
    { 
        codigo: '0001', 
        nombre: 'Audifonos', 
        stock: 100, 
        precio: 30000, 
        color: 'blue', 
        destacado: true 
    },
    { 
        codigo: '0002', 
        nombre: 'Televisor', 
        stock: 500, 
        precio: 10000, 
        color: 'red', 
        destacado: false 
    },
    { 
        codigo: '0003', 
        nombre: 'Telefono', 
        stock: 200, 
        precio: 20000, 
        color: 'red', 
        destacado: false 
    },
    { 
        codigo: '0004', 
        nombre: 'Reloj', 
        stock: 300, 
        precio: 40000, 
        color: 'red', 
        destacado: true 
    },
  ])

  const filtroNombre = ref('')
  const filtroColor = ref('todos')
  const soloDestacados = ref(false)

  // Getters computados
  const coloresDisponibles = computed(() => {
    const colores = productos.value.map(p => p.color)
    return ['todos', ...new Set(colores)]
  })

  const productosFiltrados = computed(() => {
    return productos.value.filter(p => {
      const coincideNombre = p.nombre.toLowerCase().includes(filtroNombre.value.toLowerCase())
      const coincideColor = filtroColor.value === 'todos' || p.color === filtroColor.value
      const coincideDestacado = !soloDestacados.value || p.destacado
      return coincideNombre && coincideColor && coincideDestacado
    })
  })

  const totalProductos = computed(() => productos.value.length)
  const stockTotal = computed(() => productos.value.reduce((acc, p) => acc + p.stock, 0))

  // Acciones
  const setFiltroNombre = valor => filtroNombre.value = valor
  const setFiltroColor = valor => filtroColor.value = valor
  const toggleDestacados = () => soloDestacados.value = !soloDestacados.value

  return {
    productos,
    filtroNombre,
    filtroColor,
    soloDestacados,
    productosFiltrados,
    coloresDisponibles,
    totalProductos,
    stockTotal,
    setFiltroNombre,
    setFiltroColor,
    toggleDestacados
  }
})