# 阶段一：构建前端静态产物
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# 阶段二：最小化生产运行镜像（零运行时第三方依赖，严格监听 PORT 环境变量）
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

COPY package.json ./
COPY server.mjs ./
COPY --from=builder /app/dist ./dist

EXPOSE 8080

CMD ["node", "server.mjs"]
