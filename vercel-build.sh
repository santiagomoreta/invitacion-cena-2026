#!/bin/bash
# Clean npm auth before Vercel build
set -e

echo "Cleaning npm config..."
npm config set registry https://registry.npmjs.org/
npm config delete _auth
npm config delete _authToken
npm config delete _password
npm config delete _username

echo "Installing dependencies..."
npm install

echo "Building..."
npm run build
