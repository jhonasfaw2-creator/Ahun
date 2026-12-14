# Ahun: build once, run small. The images hold no data; everything lives in Postgres.
# Two targets: run (the web app, the default) and worker (background jobs: npm run worker).

FROM node:22-bookworm-slim AS deps
WORKDIR /app
# .npmrc skips install scripts: better-sqlite3 (used only to import v1 data) ships ready-made binaries.
COPY package.json package-lock.json .npmrc ./
RUN npm ci

FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 \
    AHUN_STANDALONE=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# The worker runs the TypeScript entry point with tsx, so it keeps the source and node_modules.
FROM node:22-bookworm-slim AS worker
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
RUN useradd --system --uid 1001 --home-dir /app ahun
COPY --from=build --chown=ahun /app ./
USER ahun
CMD ["npm", "run", "worker"]

# Last, so a plain `docker build .` gives the web app.
FROM node:22-bookworm-slim AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    AHUN_DB_PATH=/data/ahun.db
RUN useradd --system --uid 1001 --home-dir /app ahun && mkdir /data && chown ahun /data
COPY --from=build --chown=ahun /app/.next/standalone ./
COPY --from=build --chown=ahun /app/.next/static ./.next/static
COPY --from=build --chown=ahun /app/public ./public
COPY --from=build --chown=ahun /app/drizzle ./drizzle
USER ahun
EXPOSE 3000
# Any answer below 500 means the server is up, including the redirect to the sign-in page.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/login').then(r=>process.exit(r.status<500?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
