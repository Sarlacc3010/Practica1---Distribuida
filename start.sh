#!/bin/bash

# Script de inicio para Star Wars Fullstack App

echo "⭐ Star Wars Fullstack App"
echo "=========================="

# Verificar si Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker no está instalado. Por favor, instálalo primero."
    exit 1
fi

# Verificar si Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose no está instalado. Por favor, instálalo primero."
    exit 1
fi

echo "✅ Docker y Docker Compose están instalados"

# Crear archivo .env si no existe
if [ ! -f .env ]; then
    echo "📝 Creando archivo .env..."
    cp .env.example .env
    echo "✅ Archivo .env creado"
fi

# Iniciar servicios
echo ""
echo "🚀 Iniciando servicios..."
docker-compose up -d

# Esperar a que MongoDB esté listo
echo ""
echo "⏳ Esperando a que MongoDB esté listo..."
sleep 5

echo ""
echo "✅ ¡Servicios iniciados!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔌 Backend: http://localhost:5000"
echo "🗄️  MongoDB: localhost:27017"
echo ""
echo "💡 Tip: Usa 'docker-compose logs -f' para ver los logs"
echo "💡 Tip: Usa 'docker-compose down' para detener los servicios"
