# Stage 1: Build the Angular application
FROM node:24-alpine AS build
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm ci

# Copy the source code and build the application
COPY . .
RUN npm run build -- --configuration=production

# Stage 2: Serve the application using Nginx
FROM nginx:1.25-alpine
COPY --from=build /app/dist/shree-harshadi-school/browser /usr/share/nginx/html

# Copy custom nginx configuration to handle Angular client-side routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
