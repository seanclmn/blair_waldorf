import type { FastifyPluginAsync } from 'fastify'
import { Type, type Static } from 'typebox'
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'


export const FileSchema = Type.Object({
  id: Type.String({ format: 'uuid' }),
  title: Type.String({}),
  url: Type.String(),
  size: Type.Number(),
  format: Type.String(),
})

export type File = Static<typeof FileSchema>
