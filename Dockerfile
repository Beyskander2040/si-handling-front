# Étape 1 : build de l'application Angular
FROM node:18 AS build

WORKDIR /app

# Copier package.json + package-lock.json (ou npm-shrinkwrap.json)
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier tout le projet
COPY . .

# Build de production Angular
RUN npm run build -- --configuration production

# Étape 2 : serveur nginx pour servir l'app
FROM nginx:stable-alpine

# Copier les fichiers build Angular dans le dossier de nginx
COPY --from=build /app/dist/demo1/browser /usr/share/nginx/html

# Copier config nginx custom si besoin (optionnel)
# COPY nginx.conf /etc/nginx/nginx.conf

# Exposer le port 80
EXPOSE 80

# Commande par défaut
CMD ["nginx", "-g", "daemon off;"]
