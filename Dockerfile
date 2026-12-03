
# =================================
# Stage 1: Testing
# =================================
FROM node:24-alpine AS testing

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run lint

RUN npm test


# =================================
# Stage 2: Production
# =================================
FROM node:24-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Update Alpine OS packages
RUN apk upgrade --no-cache

COPY package*.json ./

# Install production dependencies and remove npm from runtime image
RUN npm ci --omit=dev \
    && npm cache clean --force \
    && rm -rf /usr/local/lib/node_modules/npm \
              /usr/local/bin/npm \
              /usr/local/bin/npx

COPY --from=testing /app/index.js ./index.js

EXPOSE 3000

# Run directly with Node.js
CMD ["node", "index.js"]
