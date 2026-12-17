
# Stage 1: Build dan pengujian
FROM node:26.13.1-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run lint
RUN npm test

# Stage 2: Runtime
FROM node:26.13.1-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/src ./src
COPY --from=builder /app/package.json ./package.json

CMD ["node", "-e", "console.log('SIBPBD Coding Standards - Runtime Ready')"]
