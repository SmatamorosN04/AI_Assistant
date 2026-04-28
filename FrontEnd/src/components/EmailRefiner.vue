<script setup lang="ts">
import { ref } from 'vue'
import { useAi } from '../composable/useAI'

const userInput = ref('')
const selectedStyle = ref ('profesional')

const { refinedEmail, isLoading, error, refineEmail } = useAi()

const handleRefine = async () => {
  if (userInput.value.trim().length < 5) return
  await refineEmail(userInput.value, selectedStyle.value)
}

const copyToClipboard = () => {
    navigator.clipboard.writeText(refinedEmail.value)
    alert('Copiado al portapapeles')
}
</script>

<template>
    <div class="bg-white shadow-xl rounded-2xl p-6 border border-gray-100">
        <header class="mb-6">
            <h2 class="text-xl font-bold text-gray-800">Refinador de Correos AI</h2>
            <p class="text-sm text-gray-500">Esto sirve para volver muy profesional la respuesta de algun correo </p>
        </header>

        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1 ">El borrador: </label>
                <textarea
                v-model="userInput"
                placeholder="Ej: dile a Juan que no llegare a la reunion"
                class="w-full p-4 border border-gray-200 rounded-xl h-32 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-800"
                ></textarea>
            </div>

            <div class="flex flex-wrap items-center gap-4">
                <div class="flex-1 min-w-[150px]">
                    <label class="block text-xs font-semibold text-gray-400 uppercase mb-1">Tono</label>
                    <select v-model="selectedStyle" class="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 outline-none">
                        <option value="profesional"> Profesional</option>
                        <option value="diplomático"> Diplomático</option>
                        <option value="amigable"> Amigable</option>
                        <option value="urgente"> Urgente</option>
                        <option value="vulgar"> Agresivo</option>
                        
                    </select>
                </div>

                <button 
                @click="handleRefine"
                :disabled="isLoading || userInput.length < 5"
                class="mt-5 px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursos-not-allowed transition-colors shadow-md shadow-blue-200"
                >
                  <span v-if="isLoading" class="flex items-center gap-2">
                    <svg class="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                        Procesando...
                 </span>
                <span v-else>Mejorar Correo</span>
                </button>
            </div>
        </div>

        <p v-if="error" class="mt-4 text-sm text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">
            {{error}}
        </p>

        <div v-if="refinedEmail" class="mt-8 border-t pt-6 animate-fade-in">
            <div class="flex justify-between items-center mb-3">
                <h3 class="font-bold text-gray-700">Resultado con la IA aplicada</h3>
                <button @click="copyToClipboard" class="text-xs text-blue-600 hover:underline font-medium">
                    Copiar texto
                </button>
            </div>
            <div class="p-4 bg-blue-50 border border-blue-100 rounded-xl relative">
                <pre class="whitespace-pre-wrap text-gray-800 text-sm leading-relaxed">{{refinedEmail}}</pre>
            
            </div>
        </div>
    </div>
    </template>

<style scoped>
.animate-fade-in {
    animation:fadeIn 0.4 ease-out;
}
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px);}
    to { opacity: 1; transform: translateY(0)}
}
</style>