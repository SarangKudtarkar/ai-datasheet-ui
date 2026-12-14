FROM node:20-slim AS build
WORKDIR /ui
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx ng build

FROM nginx:alpine
COPY --from=build /ui/dist/pvt_interface/browser /usr/share/nginx/html
