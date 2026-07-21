FROM node:20-alpine AS base
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --production

COPY . ./

EXPOSE 5000
ENV PORT=5000
CMD ["node", "server.js"]
