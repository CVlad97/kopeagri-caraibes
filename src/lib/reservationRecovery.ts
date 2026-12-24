// Keep only a request ID and payload digest; never store the delivery address.
const prefix = 'kopeagri-reservation-v1:'
type Pending = { key: string, digest: string }
type StorageLike = Pick<Storage,'getItem'|'setItem'|'removeItem'>
function storageKey(user:string,lot:string){return prefix+user+':'+lot}
function readPending(storage: StorageLike, user:string, lot:string): Pending|null {
 const value=storage.getItem(storageKey(user,lot))
 if (!value) return null
 try{
  const p=JSON.parse(value)
  if(typeof p.key==='string' && /^[0-9a-f-]{36}$/i.test(p.key) && typeof p.digest==='string' && /^[0-9a-f]{64}$/.test(p.digest)) return p
 }catch{/* malformed data must fail closed */}
 throw new Error('Une réservation est à vérifier. Consultez vos demandes avant de réessayer.')
}
async function digest(qty:number, delivery:string){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([qty,delivery])))
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
export async function beginReservation(storage:StorageLike,user:string,lot:string,qty:number,delivery:string):Promise<string>{
 if(!user||!lot||!Number.isFinite(qty)||qty<=0||!delivery.trim())throw new Error('Quantité et retrait/livraison requis.')
 const hash=await digest(qty,delivery)
 const prior=readPending(storage,user,lot)
 if(prior){
  if(prior.digest!==hash)throw new Error('Une réservation précédente reste à vérifier. Réessayez avec les mêmes informations ou consultez « Mes demandes ».')
  return prior.key
 }
 const next={key:crypto.randomUUID(),digest:hash}
 storage.setItem(storageKey(user,lot),JSON.stringify(next))
 if(readPending(storage,user,lot)?.key!==next.key)throw new Error('Impossible de sécuriser la réservation. Réessayez.')
 return next.key
}
export function completeReservation(storage:StorageLike,user:string,lot:string,key:string){
 if(readPending(storage,user,lot)?.key===key)storage.removeItem(storageKey(user,lot))
}
export function pendingReservation(storage:StorageLike,user:string,lot:string):string|null {
 return readPending(storage,user,lot)?.key??null
}
