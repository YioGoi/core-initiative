FROM node:24-bookworm-slim AS builder
WORKDIR /build
RUN npm install --global pnpm@10.28.2
COPY . .
RUN pnpm install --frozen-lockfile
ARG APP
ARG SITE_ORIGIN
ARG CHALLENGE_ID
ARG CONTACT_EMAIL
ARG SITE_INDEXING=enabled
ARG DEPLOYMENT_VERSION
ENV NEXT_TELEMETRY_DISABLED=1 NODE_ENV=production \
    NEXT_PUBLIC_SITE_ORIGIN=$SITE_ORIGIN \
    NEXT_PUBLIC_CONTACT_DELIVERY=enabled \
    NEXT_PUBLIC_TURNSTILE_SITE_KEY=$CHALLENGE_ID \
    NEXT_PUBLIC_CONTACT_EMAIL=$CONTACT_EMAIL \
    NEXT_PUBLIC_SITE_INDEXING=$SITE_INDEXING \
    DEPLOYMENT_VERSION=$DEPLOYMENT_VERSION
RUN pnpm --filter "$APP" build \
 && mkdir -p "$APP/public" \
 && cp -r "$APP/public" "$APP/.next/standalone/$APP/public" \
 && cp -r "$APP/.next/static" "$APP/.next/standalone/$APP/.next/static"

FROM node:24-bookworm-slim AS runner
WORKDIR /app
ARG APP
ENV APP=$APP NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 \
    NEXT_TELEMETRY_DISABLED=1 NODE_OPTIONS=--max-old-space-size=256 MALLOC_ARENA_MAX=2
COPY --from=builder --chown=node:node /build/${APP}/.next/standalone ./
USER node
EXPOSE 3000
CMD ["sh", "-c", "exec node \"$APP/server.js\""]
