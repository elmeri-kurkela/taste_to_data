FROM node:22-alpine AS dependencies
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY backend/package.json backend/package-lock.json ./backend/
RUN npm ci --prefix backend

FROM node:22-alpine AS build
WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/backend/node_modules ./backend/node_modules
COPY . .

# Prisma's config requires a URL at generation time; the real URL is supplied at runtime.
ENV DATABASE_URL="postgresql://build:build@localhost:5432/build?schema=public"
RUN npm run build

FROM build AS production-dependencies
RUN cd backend && npm prune --omit=dev

FROM node:22-alpine AS production
ENV NODE_ENV=production
ENV PORT=3000
WORKDIR /app

COPY --from=production-dependencies --chown=node:node /app/dist ./dist
COPY --from=production-dependencies --chown=node:node /app/backend/dist ./backend/dist
COPY --from=production-dependencies --chown=node:node /app/backend/node_modules ./backend/node_modules

USER node
EXPOSE 3000
CMD ["node", "backend/dist/server.js"]
