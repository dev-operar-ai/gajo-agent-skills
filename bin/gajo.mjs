#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
const args=process.argv.slice(2);
const help=`Gajo CLI — frutas y verduras a domicilio en Mendoza

Uso:
  gajo catalog [--query nombre]       Leer productos y precios actuales
  gajo quote --file bolsa.json       Cotizar una bolsa sin comprar
  gajo prepare --file pedido.json    Preparar un enlace privado para revisión
  gajo sandbox catalog              Consultar productos ficticios
  gajo sandbox quote --file bolsa.json
  gajo docs                         Mostrar documentación oficial

El JSON usa catalogVersion e items: [{id, quantity}]. Para prepare agregar delivery
con name, phone, address, zone, date, slot y notes opcional. date debe ser el label
exacto del catálogo. Preparar no cobra, no reserva stock y no confirma la compra.
No publicar el enlace privado de revisión. No enviar tarjetas ni credenciales.
API: https://www.gajoverduleria.com/docs
`;
async function main(){
 if(!args.length || args.includes('--help') || args.includes('-h')){console.log(help);return;}
 if(args[0]==='--version'){console.log('1.1.0');return;}
 if(args[0]==='docs'){console.log('https://www.gajoverduleria.com/docs\nhttps://www.gajoverduleria.com/openapi.json\nMCP: https://www.gajoverduleria.com/mcp');return;}
 const sandbox=args[0]==='sandbox';if(sandbox)args.shift();
 const action=args.shift();if(!['catalog','quote','prepare'].includes(action))throw new Error('Comando no válido. Usá --help.');
 const params=new Map();while(args.length){const name=args.shift();if(!['--query','--file'].includes(name) || !args.length || params.has(name))throw new Error('Argumentos no válidos. Usá --help.');params.set(name,args.shift());}
 const origin=new URL(process.env.GAJO_API_ORIGIN || 'https://www.gajoverduleria.com');
 if(origin.origin!=='https://www.gajoverduleria.com' && !(/^http:$/.test(origin.protocol) && ['localhost','127.0.0.1'].includes(origin.hostname)))throw new Error('GAJO_API_ORIGIN debe ser el origen oficial o localhost para pruebas.');
 let options={signal:AbortSignal.timeout(30000)};
 if(action!=='catalog'){
  if(!params.has('--file') || params.has('--query'))throw new Error('Usá --file con un archivo JSON de la bolsa o pedido.');
  const path=params.get('--file');let body;
  if(path==='-'){const chunks=[];let size=0;for await(const chunk of process.stdin){size+=chunk.length;if(size>16384)throw new Error('El JSON es demasiado grande.');chunks.push(chunk);}body=Buffer.concat(chunks).toString('utf8');}
  else body=await readFile(path,'utf8');
  if(Buffer.byteLength(body)>16384)throw new Error('El JSON es demasiado grande.');
  JSON.parse(body);options={...options,method:'POST',headers:{'Content-Type':'application/json'},body};
 }else if(params.has('--file'))throw new Error('catalog no recibe un archivo.');
 const response=await fetch(new URL(`/api/${sandbox?'sandbox':'agent'}/v1/${action}`,origin),options);
 const result=await response.json();if(!response.ok)throw new Error(`${result.code || response.status}: ${result.message || result.error || 'Solicitud rechazada'}`);
 if(action==='catalog' && params.has('--query')){const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const query=clean(params.get('--query'));result.products=result.products.filter(p=>clean(p.name).includes(query));}
 console.log(JSON.stringify(result,null,2));
}
main().catch(error=>{console.error(`Gajo: ${error.message}`);process.exitCode=1;});
