FROM mcr.microsoft.com/playwright:v1.63.0-noble
WORKDIR /retos
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD ["node", "verificar-todo.mjs"]
