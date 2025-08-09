# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Generate static site
RUN npm run generate

# Production stage
FROM nginx:alpine

# Copy built files from dist directory to nginx html directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config if you have custom config (optional)
# COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]