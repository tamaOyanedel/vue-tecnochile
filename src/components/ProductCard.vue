<template>
  <div class="col-md-4 mb-3">
    <div class="card h-100 shadow-sm">
      <div class="card-body">
        <h5 class="card-title text-primary">{{ producto.nombre }}</h5>
        <p class="card-text mb-1">
            <strong>Código: </strong>
            {{ producto.codigo }}
        </p>
        <p class="card-text mb-1">
            <strong>Stock: </strong>
            {{ producto.stock }}
        </p>
        <p class="card-text">
            <strong>Precio: </strong>
            ${{ producto.precio.toLocaleString() }}
        </p>
      </div>
      <div class="card-footer text-end bg-light">
        <span v-if="producto.destacado" class="badge bg-warning text-dark">Destacado</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  producto: Object
})
</script>