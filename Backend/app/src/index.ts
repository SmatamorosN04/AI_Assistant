import { Elysia, t} from 'elysia';
import { cors } from '@elysiajs/cors';
import { AiService } from './services/AiService';

const ai = new  AiService();

const app = new Elysia()
// @ts-ignore
.use(cors())
.post('/api/refine', async({body, set}) => {
 try{
  const result = await ai.refineEmail(body.text, body.style);
  return { success: true, email: result}
 } catch (error){
  set.status = 500;
  return { success: false, error: "La IA no respondio correctamente."};
 }
}, {
  body: t.Object({
    text: t.String({ minLength: 5}),
    style: t.String()
  })
})
.listen(3000);

console.log(`Backend Corriendo en http://localhost:3000`)