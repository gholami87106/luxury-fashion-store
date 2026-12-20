FROM node:22-alpine AS base

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# مقدار پیش‌فرض زمان ساخت؛ در زمان اجرا مقدار واقعی DATABASE_URL از متغیر محیطی خوانده می‌شود
ENV DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5432/app_db"
ENV NODE_ENV="production"

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
