import type { FastifyPluginAsync } from 'fastify'
import { Type } from 'typebox'
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'
import { FileSchema, File } from '../../modules/storage/file.entity.js'
const storage: FastifyPluginAsync = async (fastify): Promise<void> => {
  const files: File[] = []

  fastify.withTypeProvider<TypeBoxTypeProvider>().get('/files', {
    schema: {
      response: { 200: Type.Array(FileSchema) }
    }
  }, async () => {
    return files
  })
}

export default storage
