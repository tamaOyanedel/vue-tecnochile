<template>
  <div>
    <h2 class="mb-4">Catálogo de Productos</h2>

    <!-- Filtros -->
    <div class="row mb-4 align-items-end g-3">
      <div class="col-md-4">
        <label class="form-label fw-bold">Buscar por nombre:</label>
        <input
          v-model="store.filtroNombre"
          @input="store.setFiltroNombre(store.filtroNombre)"
          class="form-control"
          placeholder="Escribe un nombre..."
        />
      </div>

      <div class="col-md-3">
        <label class="form-label fw-bold">Filtrar por color:</label>
        <select
          v-model="store.filtroColor"
          @change="store.setFiltroColor(store.filtroColor)"
          class="form-select"
        >
          <option v-for="color in store.coloresDisponibles" :key="color" :value="color">
            {{ color.charAt(0).toUpperCase() + color.slice(1) }}
          </option>
        </select>
      </div>

      <div class="col-md-3">
        <label class="form-label fw-bold">Productos destacados:</label><br />
        <button
          @click="store.toggleDestacados"
          :class="['btn', store.soloDestacados ? 'btn-warning' : 'btn-outline-warning']"
        >
          {{ store.soloDestacados ? 'Ver todos' : 'Ver solo destacados' }}
        </button>
      </div>
    </div>

    <!-- Estadísticas -->
    <div class="d-flex justify-content-between mb-3">
      <span class="badge bg-primary p-2">
        Productos registrados: {{ store.totalProductos }}
      </span>
      <span class="badge bg-success p-2">
        Stock total: {{ store.stockTotal }}
      </span>
    </div>

    <!-- Lista de productos -->
    <div class="row">
      <ProductCard
        v-for="producto in store.productosFiltrados"
        :key="producto.codigo"
        :producto="producto"
      />
    </div>

    <div v-if="store.productosFiltrados.length === 0" class="text-center text-muted mt-4">
      <p>No se encontraron productos con esos filtros.</p>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from '../stores/useProductStore'
import ProductCard from '../components/ProductCard.vue'

const store = useProductStore()
</script>
