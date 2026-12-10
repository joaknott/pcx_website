import { type SchemaTypeDefinition } from 'sanity'
import { producto } from './producto'
import { trabajo } from './trabajo'
import { servicio } from './servicio'
import { configuracionSitio } from './configuracionSitio'
import categoria from './categoria'
import { sistema } from './sistema'


export const schemaTypes = [producto, categoria, servicio, sistema, trabajo]

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [producto, trabajo, servicio, configuracionSitio],
}