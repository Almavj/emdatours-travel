FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./
# Build-time tools such as TypeScript and Tailwind are devDependencies.
# Keep them available through the Next build, then switch the runtime env to production.
RUN npm ci --include=dev

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000
CMD ["npm", "run", "start"]
