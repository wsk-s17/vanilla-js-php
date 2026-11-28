FROM node:24-alpine AS node

WORKDIR /app

COPY .npmrc package*.json ./

RUN npm install --omit=dev && mkdir -p node_modules

FROM php:8.2-apache

COPY --from=node /usr/local/bin/node /usr/local/bin/
COPY --from=node /lib/ld-musl-x86_64.so.1 /lib/
COPY --from=node /usr/lib/libstdc++.so.6 /usr/lib/libgcc_s.so.1 /usr/lib/

RUN docker-php-ext-install mysqli pdo_mysql \
	&& sed -i '/<Directory \/var\/www\/>/,/<\/Directory>/ s/AllowOverride None/AllowOverride All/' /etc/apache2/apache2.conf

COPY --chown=www-data:www-data . /var/www/html
COPY --from=node --chown=www-data:www-data /app/node_modules /var/www/html/node_modules

RUN sed -i 's/\r$//' /var/www/html/docker-entrypoint.sh

ENTRYPOINT ["sh", "/var/www/html/docker-entrypoint.sh"]
