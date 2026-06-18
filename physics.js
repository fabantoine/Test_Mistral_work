// Physics calculations for electromagnetic induction simulation

class ElectromagneticInduction {
    constructor() {
        this.B = 1.0; // Magnetic field in Tesla
        this.A = 0.1; // Coil area in m²
        this.N = 50; // Number of turns
        this.omega = 50; // Angular velocity in rad/s
        this.R = 2.0; // Resistance in Ohms
        this.theta = 0; // Angle in degrees
        this.time = 0; // Time in seconds
        this.isRunning = false;
        this.animationId = null;
        this.lastTime = 0;
    }

    // Calculate magnetic flux: Φ = B * A * cos(θ)
    calculateFlux(thetaInDegrees = null) {
        const thetaRad = (thetaInDegrees !== null ? thetaInDegrees : this.theta) * Math.PI / 180;
        return this.B * this.A * Math.cos(thetaRad) * this.N;
    }

    // Calculate induced voltage: ε = -N * dΦ/dt
    calculateInducedVoltage(thetaInDegrees = null, dt = 0.01) {
        const thetaRad = (thetaInDegrees !== null ? thetaInDegrees : this.theta) * Math.PI / 180;
        
        // For sinusoidal motion: Φ = B*A*N*cos(ωt)
        // dΦ/dt = -B*A*N*ω*sin(ωt)
        // ε = -N * dΦ/dt = N*B*A*ω*sin(ωt)
        const fluxDerivative = -this.B * this.A * this.N * this.omega * Math.sin(thetaRad);
        const inducedVoltage = -this.N * fluxDerivative;
        
        return inducedVoltage;
    }

    // Calculate induced current: I = ε / R
    calculateInducedCurrent(voltage = null) {
        const v = voltage !== null ? voltage : this.calculateInducedVoltage();
        return v / this.R;
    }

    // Calculate power: P = ε² / R
    calculatePower(voltage = null) {
        const v = voltage !== null ? voltage : this.calculateInducedVoltage();
        return Math.pow(v, 2) / this.R;
    }

    // Calculate efficiency (simplified model)
    // In a real alternator, efficiency = electrical power output / mechanical power input
    // For simulation purposes, we'll use a simplified model
    calculateEfficiency() {
        const electricalPower = this.calculatePower();
        // Assume mechanical power input is slightly higher than electrical power
        const mechanicalPower = electricalPower * 1.2; // 20% losses
        const efficiency = (electricalPower / mechanicalPower) * 100;
        return Math.min(efficiency, 100); // Cap at 100%
    }

    // Determine current direction based on Lenz's law
    determineCurrentDirection(dThetaDt = null) {
        const omega = dThetaDt !== null ? dThetaDt : this.omega;
        const thetaRad = this.theta * Math.PI / 180;
        
        // The direction of induced current opposes the change in flux
        // If flux is decreasing (dΦ/dt < 0), current creates field to increase flux
        // If flux is increasing (dΦ/dt > 0), current creates field to decrease flux
        
        const dPhiDt = -this.B * this.A * this.N * omega * Math.sin(thetaRad);
        
        if (dPhiDt > 0) {
            return "Anti-horaire (↺)"; // Counter-clockwise
        } else if (dPhiDt < 0) {
            return "Horaire (↻)"; // Clockwise
        } else {
            return "Aucun courant"; // No current
        }
    }

    // Update parameters
    updateParameters(params) {
        this.B = params.B !== undefined ? parseFloat(params.B) : this.B;
        this.A = params.A !== undefined ? parseFloat(params.A) : this.A;
        this.N = params.N !== undefined ? parseInt(params.N) : this.N;
        this.omega = params.omega !== undefined ? parseFloat(params.omega) : this.omega;
        this.R = params.R !== undefined ? parseFloat(params.R) : this.R;
        this.theta = params.theta !== undefined ? parseFloat(params.theta) : this.theta;
    }

    // Get all current parameters
    getParameters() {
        return {
            B: this.B,
            A: this.A,
            N: this.N,
            omega: this.omega,
            R: this.R,
            theta: this.theta
        };
    }

    // Get all calculated values
    getCalculatedValues() {
        const voltage = this.calculateInducedVoltage();
        const current = this.calculateInducedCurrent(voltage);
        const power = this.calculatePower(voltage);
        
        return {
            flux: this.calculateFlux(),
            voltage: voltage,
            current: current,
            power: power,
            efficiency: this.calculateEfficiency(),
            direction: this.determineCurrentDirection()
        };
    }

    // Start simulation
    startSimulation() {
        this.isRunning = true;
        this.lastTime = performance.now();
        this.animate();
    }

    // Stop simulation
    stopSimulation() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    // Animation loop
    animate() {
        if (!this.isRunning) return;
        
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000; // Convert to seconds
        this.lastTime = currentTime;
        
        // Update angle based on angular velocity
        this.theta = (this.theta + this.omega * deltaTime * (180 / Math.PI)) % 360;
        
        // Continue animation
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    // Reset simulation
    reset() {
        this.stopSimulation();
        this.time = 0;
        this.theta = 0;
    }
}

// Calculator functions
class InductionCalculator {
    static calculateFlux(B, A, N, thetaDegrees) {
        const thetaRad = thetaDegrees * Math.PI / 180;
        return B * A * Math.cos(thetaRad) * N;
    }

    static calculateDeltaFlux(B, A, N, theta1, theta2) {
        const flux1 = this.calculateFlux(B, A, N, theta1);
        const flux2 = this.calculateFlux(B, A, N, theta2);
        return flux2 - flux1;
    }

    static calculateInducedVoltage(N, deltaFlux, deltaTime) {
        return -N * (deltaFlux / deltaTime);
    }

    static calculateEfficiency(Pout, Pin) {
        return (Pout / Pin) * 100;
    }

    static calculateLosses(Pin, Pout) {
        return Pin - Pout;
    }
}

// Quiz questions
const quizQuestions = [
    {
        question: "Selon la loi de Faraday, la tension induite est proportionnelle à :",
        options: [
            "La résistance du circuit",
            "La vitesse de variation du flux magnétique",
            "La température de la bobine",
            "La couleur du fil"
        ],
        correctAnswer: 1
    },
    {
        question: "La loi de Lenz stipule que le courant induit :",
        options: [
            "S'ajoute à la variation du flux qui l'a produit",
            "S'oppose à la variation du flux qui l'a produit",
            "Est toujours dans le sens horaire",
            "Est proportionnel à la résistance"
        ],
        correctAnswer: 1
    },
    {
        question: "Dans un alternateur, l'énergie mécanique est convertie en :",
        options: [
            "Énergie thermique",
            "Énergie électrique",
            "Énergie chimique",
            "Énergie nucléaire"
        ],
        correctAnswer: 1
    },
    {
        question: "Le flux magnétique à travers une bobine est maximal lorsque :",
        options: [
            "Le champ magnétique est perpendiculaire à la surface",
            "Le champ magnétique est parallèle à la surface",
            "La bobine est en mouvement",
            "La résistance est minimale"
        ],
        correctAnswer: 0
    },
    {
        question: "Le rendement d'un alternateur est le rapport entre :",
        options: [
            "La puissance mécanique d'entrée et la puissance électrique de sortie",
            "La puissance électrique de sortie et la puissance mécanique d'entrée",
            "La tension et le courant",
            "Le nombre de spires et la surface"
        ],
        correctAnswer: 1
    },
    {
        question: "Si on double le nombre de spires dans une bobine, la tension induite :",
        options: [
            "Est divisée par 2",
            "Reste la même",
            "Est multipliée par 2",
            "Est multipliée par 4"
        ],
        correctAnswer: 2
    },
    {
        question: "La direction du courant induit dépend de :",
        options: [
            "La couleur de la bobine",
            "La variation du flux magnétique",
            "La température ambiante",
            "La longueur du fil"
        ],
        correctAnswer: 1
    }
];

// Export for use in script.js
window.ElectromagneticInduction = ElectromagneticInduction;
window.InductionCalculator = InductionCalculator;
window.quizQuestions = quizQuestions;
