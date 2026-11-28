# Imagen base con Node.js
FROM node:22-alpine

WORKDIR /app

# Instalar dependencias de React/Vite
COPY package.json ./
RUN npm install

# Copiar el código del proyecto
COPY . .

EXPOSE 5173

# --host 0.0.0.0 hace que Vite escuche en todas las redes
# (si no, la página no se vería desde el navegador fuera del contenedor)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
