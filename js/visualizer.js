class Visualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = 700;
        this.canvas.height = 500;
        this.time = 0;
        this.animationId = null;
    }

    dibujarCirculos(numeros) {
        // Cancelar animación anterior
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        this.numeros = numeros;
        this.animate();
    }
    
    animate() {
        this.time += 0.02;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Fondo con gradiente
        const bgGradient = this.ctx.createRadialGradient(
            this.canvas.width/2, this.canvas.height/2, 0,
            this.canvas.width/2, this.canvas.height/2, 400
        );
        bgGradient.addColorStop(0, 'rgba(30, 30, 60, 0.5)');
        bgGradient.addColorStop(1, 'rgba(10, 10, 30, 0.8)');
        this.ctx.fillStyle = bgGradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        if (!this.numeros || this.numeros.length === 0) {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            this.ctx.font = '18px Segoe UI';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('🎯 Ingrese números para visualizar', 
                this.canvas.width/2, this.canvas.height/2);
            this.ctx.fillText('Los números aparecerán en círculo', 
                this.canvas.width/2, this.canvas.height/2 + 40);
            return;
        }

        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 80;
        
        // Círculos orbitales decorativos
        for (let r = 0; r < 3; r++) {
            this.ctx.beginPath();
            this.ctx.arc(centerX, centerY, radius + r * 15 + 10, 0, 2 * Math.PI);
            this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 - r * 0.01})`;
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
        }
        
        // Partículas orbitando
        for (let i = 0; i < 20; i++) {
            const angle = this.time + (i * Math.PI * 2) / 20;
            const orbitRadius = radius + 20 + Math.sin(this.time * 2 + i) * 10;
            const px = centerX + orbitRadius * Math.cos(angle);
            const py = centerY + orbitRadius * Math.sin(angle);
            
            this.ctx.beginPath();
            this.ctx.arc(px, py, 2, 0, 2 * Math.PI);
            this.ctx.fillStyle = `rgba(108, 92, 231, ${0.3 + Math.sin(this.time + i) * 0.2})`;
            this.ctx.fill();
        }

        const colores = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
            '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
            '#FF8A5C', '#EA5455', '#7367F0', '#32CCBC', '#F6416C',
            '#FFD93D', '#6BCB77', '#4D96FF', '#FF6B6B', '#C9B1FF'
        ];

        const angleStep = (2 * Math.PI) / this.numeros.length;
        
        this.numeros.forEach((num, index) => {
            const angle = index * angleStep - Math.PI / 2 + Math.sin(this.time + index) * 0.05;
            const currentRadius = radius + Math.sin(this.time * 1.5 + index) * 5;
            const x = centerX + currentRadius * Math.cos(angle);
            const y = centerY + currentRadius * Math.sin(angle);
            
            // Sombra del círculo
            this.ctx.beginPath();
            this.ctx.arc(x + 3, y + 3, 32, 0, 2 * Math.PI);
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.fill();
            
            // Círculo principal con gradiente
            this.ctx.beginPath();
            this.ctx.arc(x, y, 32, 0, 2 * Math.PI);
            
            const gradient = this.ctx.createRadialGradient(x - 5, y - 5, 0, x, y, 32);
            gradient.addColorStop(0, colores[index % colores.length]);
            gradient.addColorStop(0.5, colores[(index + 5) % colores.length]);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
            
            // Brillo
            this.ctx.beginPath();
            this.ctx.arc(x - 8, y - 8, 10, 0, 2 * Math.PI);
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            this.ctx.fill();
            
            // Borde brillante
            this.ctx.beginPath();
            this.ctx.arc(x, y, 32, 0, 2 * Math.PI);
            this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 + Math.sin(this.time * 3 + index) * 0.3})`;
            this.ctx.lineWidth = 3;
            this.ctx.stroke();
            
            // Número con sombra
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.font = 'bold 16px Segoe UI';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(num, x + 1, y + 1);
            
            this.ctx.fillStyle = 'white';
            this.ctx.fillText(num, x, y);
            
            // Índice
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            this.ctx.font = '10px Segoe UI';
            this.ctx.fillText(`[${index}]`, x, y + 45);
        });

        // Centro con efecto 3D
        const centerGlow = this.ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 30);
        centerGlow.addColorStop(0, 'rgba(108, 92, 231, 0.8)');
        centerGlow.addColorStop(0.5, 'rgba(108, 92, 231, 0.4)');
        centerGlow.addColorStop(1, 'rgba(108, 92, 231, 0)');
        
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 30 + Math.sin(this.time * 2) * 3, 0, 2 * Math.PI);
        this.ctx.fillStyle = centerGlow;
        this.ctx.fill();
        
        // Círculo central
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
        const centerGradient = this.ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 20);
        centerGradient.addColorStop(0, '#8b5cf6');
        centerGradient.addColorStop(1, '#5a4bd1');
        this.ctx.fillStyle = centerGradient;
        this.ctx.fill();
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 14px Segoe UI';
        this.ctx.fillText(this.numeros.length, centerX, centerY);
        this.ctx.font = '8px Segoe UI';
        this.ctx.fillText('TOTAL', centerX, centerY + 20);
        
        // Continuar animación
        this.animationId = requestAnimationFrame(() => this.animate());
    }
}