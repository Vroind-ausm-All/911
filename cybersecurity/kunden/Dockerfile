FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force && mkdir /daten && chown node:node /daten
COPY server ./server
COPY seite ./seite
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080 DATEN=/daten
USER node
VOLUME /daten
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s CMD ["node", "-e", "fetch('http://127.0.0.1:8080/api/status').then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "server/node.js"]
