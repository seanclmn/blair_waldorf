FROM node:24-alpine

WORKDIR /app

COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn/releases ./.yarn/releases
RUN node .yarn/releases/yarn-4.19.0.cjs install --immutable

COPY tsconfig.json ./
COPY src ./src
RUN node_modules/.bin/tsc

# Listen on all interfaces so Caddy can reach the API from its own container
ENV FASTIFY_ADDRESS=0.0.0.0
EXPOSE 3000

CMD ["node_modules/.bin/fastify", "start", "-l", "info", "dist/app.js"]
