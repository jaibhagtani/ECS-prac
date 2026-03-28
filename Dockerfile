FROM oven/bun:alpine

WORKDIR /app

COPY . .

RUN bun install

# Health check in Dockerfile
# Other user in Dockerfile to improve security

CMD ["bun", "run", "index.ts"]