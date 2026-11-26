# base image
FROM node:24-alpine as builder

ARG YENV
ARG S3_ACCESS_KEY_ID
ARG S3_ACCESS_SECRET_KEY

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

RUN npm run build
RUN if [ "$YENV" = "production" ]; then npm run static-upload; fi

# production environment
FROM nginx:stable-alpine3.23

RUN rm /etc/nginx/conf.d/default.conf

COPY --from=builder /app/build /usr/share/nginx/html
COPY --from=builder /app/nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/nginx /nginx

RUN chmod +x /nginx/nginx.sh

EXPOSE 80
ENTRYPOINT ["/nginx/nginx.sh"]
