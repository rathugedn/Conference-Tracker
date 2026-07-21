FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json tsconfig.json postcss.config.js tailwind.config.js vite.config.ts .
COPY App.tsx main.tsx index.html .
COPY src ./src
COPY pages ./pages
COPY types ./types
COPY api ./api

RUN npm install
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
