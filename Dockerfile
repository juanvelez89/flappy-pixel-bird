# Flappy Pixel Bird - Dockerfile
# Sirve el juego estático con nginx optimizado para producción

FROM nginx:alpine

# Instalar curl para healthcheck
RUN apk add --no-cache curl

# Copiar configuración nginx custom
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar archivos del juego
COPY game/ /usr/share/nginx/html/

# Exponer puerto 80
EXPOSE 80

# Healthcheck con período de inicio generoso
HEALTHCHECK --interval=10s --timeout=5s --start-period=15s --retries=5 \
  CMD curl -fs http://localhost/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
