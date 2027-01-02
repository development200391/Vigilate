# Untuk hosting lain yang memakai Docker. Jalankan "npm run build" dulu.
FROM node:22-alpine
WORKDIR /app
COPY dist ./dist
COPY dist-server ./dist-server
ENV PORT=8080
EXPOSE 8080
USER node
CMD ["node", "dist-server/server.mjs"]
