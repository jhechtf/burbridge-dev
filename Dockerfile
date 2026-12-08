# syntax = docker/dockerfile:1

ARG NODE_VERSION=22.21.1
FROM node:${NODE_VERSION}-slim AS base

LABEL fly_launch_runtime="SvelteKit"

WORKDIR /app
ENV NODE_ENV="production"
RUN corepack enable


# Build stage
FROM base AS build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --prod=false

COPY . .
RUN pnpm run build && pnpm prune --prod


# Runtime stage: adapter-node output
FROM base

COPY --from=build /app/build /app/build
COPY --from=build /app/node_modules /app/node_modules
COPY --from=build /app/package.json /app/package.json

ENV PORT=3000
EXPOSE 3000
CMD [ "node", "build" ]
