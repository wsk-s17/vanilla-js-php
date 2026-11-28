#!/bin/sh
set -e

if [ -s /var/www/html/index.js ]; then
	cd /var/www/html
	exec node --env-file-if-exists=.env index.js
fi

exec apache2-foreground
