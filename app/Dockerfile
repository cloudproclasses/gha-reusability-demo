FROM node:24-alpine
WORKDIR /app
COPY package*.json server.js ./
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION
# UID of the built-in non-root "node" user
USER 1000
EXPOSE 3000
CMD ["node", "server.js"]
