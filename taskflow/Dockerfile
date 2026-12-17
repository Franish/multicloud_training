# ---- Base image: small official Node.js image ----
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy dependency files first (better Docker layer caching)
COPY package*.json ./

# Install only production dependencies
RUN npm ci --omit=dev

# Copy the rest of the application code
COPY . .

# Run as the non-root "node" user for security
USER node

# Document the port the app listens on
EXPOSE 3000

# Start the app
CMD ["node", "server.js"]
