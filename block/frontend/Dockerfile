# Use Node 20 (or Node 18 if you prefer LTS)
FROM node:20

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json for caching
COPY package*.json ./

# Install dependencies
RUN npm install
RUN npm install react-toastify
# Copy the rest of your frontend code
COPY . .

# Expose React dev server port
EXPOSE 3000

# Start React dev server
CMD ["npm", "start"]