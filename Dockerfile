# Build Stage
FROM node:22.14.0-alpine AS build

# Set Working Directory
WORKDIR /app

# Copy Dependency Files
COPY package.json package-lock.json ./

# Install Dependencies
RUN npm ci

# Copy rest of the Application Code
COPY . .

# Build the Application
RUN npm run build

# ---- Stage 2: Production Stage ----
FROM nginx:alpine

# Copy static assets from build stage to Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Expose Port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
