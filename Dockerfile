FROM node:18-alpine AS base
WORKDIR /app
# Install devops deps separately for catching
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev
# copy source code
COPY . .
# Run as a non root user
USER node
EXPOSE 3000
ENV NODE_ENV=production
CMD ["npm", "start"]
