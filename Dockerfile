FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY --chown=node:node package.json LICENSE README.md server.json glama.json ./
COPY --chown=node:node src/ ./src/

USER node

ENTRYPOINT ["node", "src/index.mjs"]
