# Flappy Pixel Bird - Dockerfile
# Sirve el juego estático con nginx optimizado para producción

FROM nginx:alpine

# Copiar configuración nginx custom
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar archivos del juego
COPY game/ /usr/share/nginx/html/

# Exponer puerto 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
