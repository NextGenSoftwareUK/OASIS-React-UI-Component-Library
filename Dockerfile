# OASIS React OPORTAL — React (CRA) app served by nginx
# docker build --build-arg VITE_API_URL=https://your-web4-node/api -t oasis-react-ui .
# docker run -p 3001:80 oasis-react-ui

FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# The WEB4 address the demo signs in to. Without it the app calls its own origin, never our live servers.
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

FROM nginx:alpine AS final
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost/ || exit 1
