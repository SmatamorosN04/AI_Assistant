<script setup lang="ts">
import { ref } from 'vue';
import { useAI } from '../composable/useAI';

const userInput = ref('')
const receivedEmail = ref('')
const selectedStyle = ref('profesional')
const showContext = ref(false)

const { refinedEmail, isLoading, error, refineEmail} = useAI()

const handleRefine = async () => {
if (userInput.value.trim().length < 5) return

await refineEmail(userInput.value, selectedStyle.value, receivedEmail.value)
}

const copyToClipboard = () => {
    navigator.clipboard.writeText(refinedEmail.value)
}
</script>

<template>
    <div class="max-w-5xl mx-auto p-4 md:p-8 antialiased">
        <header class="mb-10 text-center md:text-left">
            <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">
                Email <span class="text-blue-600">SmartRefine</span>
            </h1>
            <p class="text-gray-500 mt-2 text-lg">
                transforma ideas simples encomunicacion corporativa de alto nivel
            </p>
        </header>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <section class="space-y-6">
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">

                    <button 
                    @click="showContext = !showContext"
                    class="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-2 transition-all"
                    >
                    <span class="text-lg">{{ showContext ? '-' : '+' }}</span>
                    {{ showContext ? 'Ocultar correo recibido': 'Responder a un correo existente (Contexto)'}}
                    </button>

                    <div v-if="showContext" class="mb-6 animate-slice-down">
                        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Corrreo que recibiste</label>
                        <textarea
                        v-model="receivedEmail"
                        placeholder="Pega aqui el correo al que quieres responder"
                        class="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl h-32 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
                        ></textarea>
                    </div>

                    <div class="flex flex-col sm:flex-row gap-4 items-end">
                        <div class="w-full sm:flex-1">
                            <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Tono de la respuesta</label>
                            <select v-model="selectedStyle" class="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none">
                                <option value="profesional">Profesional</option>
                                <option value="diplomatico">Diplomatico</option>
                                <option value="amigable">Amigable</option>
                                <option value="urgente">Urgente</option>
                                <option value="agresivo">Directo</option>
                            </select>
                        </div>

                        <button
                        @click="handleRefine"
                        :disabled="isLoading || userInput.length < 5"
                        class="w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                        >
                         <template v-if="isLoading">
                            <div class="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin">
                            </div>
                            procesando...
                         </template>
                         <template v-else>
                            Refinar correo
                         </template>
                        </button>
                    </div>
                </div>
                <p  v-if="error" class="text-sm text-red-600 bg-red-50 p-4 rounded-xl border border-red-100">
                    {{ error }}
                </p>
            </section>

            <section class="relative">
                <div v-if="refinedEmail" class="bg-gray-900 text-gray-100 p-8 rounded-2xl shadow-2xl h-full min-h-100 flex flex-col border border-gray-800 animate-fade-in">
                    <div class="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
                        <span class="text-xs font-bold uppercase tracking-widest text-gray-500">Resultado Generado</span>
                        <button @click="copyToClipboard" class="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors group">
                            <span>Copiar</span>
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" view-box="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />                          
                            </svg>
                        </button>
                    </div>

                    <div class="flex-1 overflow-y-auto">
                        <pre class="whitespace-pre-wrap font-sans text-base leading-relaxed text-gray-200">{{ refinedEmail }}</pre>
                    </div>

                    <div class="mt-6 pt-4 border-t border-gray-800 text-sm text-gray-500 italic text-center">
                        Generado con Inteligencia Artificial
                    </div>
                </div>

                <div v-else class="h-full min-h-100 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                    <div class="bg-gray-50 p-4 rounded-full mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <p class="font-medium">Tu correo profesional aparecerá aquí</p>
          <p class="text-xs">Escribe algo y haz clic en "Refinar"</p>
                </div>
            </section>

        </div>

    </div>
</template>

