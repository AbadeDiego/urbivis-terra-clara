FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY . .
ARG SITE_URL=https://urbivis.com.br/
RUN SITE_URL="$SITE_URL" npm run build

FROM node:24-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production PORT=80
COPY --from=build /app/dist ./dist
COPY server.mjs ./
USER node
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD wget -q -O - "http://127.0.0.1:${PORT}/healthz" || exit 1
CMD ["node", "server.mjs"]
