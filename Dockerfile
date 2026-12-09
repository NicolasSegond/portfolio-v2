# Local development only (hot reload via docker-compose).
# Production is deployed by Vercel, which builds the app itself and ignores this file.
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
