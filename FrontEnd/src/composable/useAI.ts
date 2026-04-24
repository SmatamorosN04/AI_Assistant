import { ref } from "vue";

export function useAi() {
    const refinedEmail = ref('')
    const isLoading = ref(false)
    const error = ref<string | null>(null)

    const refineEmail = async (text: string, style: string) => {
        isLoading.value = true
        error.value = null

        try{
           const response = await fetch('http://localhost:3000/api/refine', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({text, style})
           }) 

           const data = await response.json()

           if (data.success){
            refinedEmail.value = data.email
           } else {
            throw new Error(data.error || 'Error desconocido')
           }
        } catch (err){
            error.value = 'No se pudo conectar con el servidor.'
            console.error(err)
        } finally {
            isLoading.value = false
        }
    }

    return {refineEmail, isLoading, error, refinedEmail}
}