FROM node:20-slim

WORKDIR /usr/src/app

# Copy package files first for better caching
COPY package*.json ./

RUN npm install --legacy-peer-deps

# Copy the rest of the application
COPY . .

# Expose the port your server runs on
EXPOSE 5000

CMD ["node", "server.js"]
