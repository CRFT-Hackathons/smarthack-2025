# syntax=docker/dockerfile:1.4

FROM node:22-alpine3.20 AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app


FROM base AS builder

RUN apk update
RUN apk add --no-cache libc6-compat
RUN npm install turbo --global

COPY --link . .
RUN turbo prune @project/app --docker


FROM base AS installer

RUN apk add --no-cache libc6-compat

WORKDIR /app
COPY --from=builder /app/out/json/ .

RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile

COPY --from=builder /app/out/full/ .

ENV SKIP_ENV_VALIDATION=true
RUN --mount=type=cache,target=/root/.turbo \
    pnpm turbo run build --filter=@project/app


FROM base AS runner

ENV NODE_ENV=production
WORKDIR /app

RUN addgroup -g 1001 -S project \
 && adduser -S app -u 1001 -G project

USER app

COPY --from=builder --chown=project:app /app/out/json/ .
COPY --from=installer --chown=project:app /app/node_modules /app/node_modules
COPY --from=installer --chown=project:app /app/apps/app/.output /app/apps/app/.output

WORKDIR /app/apps/app
EXPOSE 8080
CMD ["pnpm", "start"]
