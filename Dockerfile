# Flappy Pixel Bird - Dockerfile
# Sirve el juego estático con nginx optimizado para producción

FROM nginx:alpine

# Copiar configuración nginx custom
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar archivos del juego
COPY game/ /usr/share/nginx/html/

# Exponer puerto 80
EXPOSE 80

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
