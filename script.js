// Main application script

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the simulation
    const simulation = new ElectromagneticInduction();
    
    // DOM Elements
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const startStopBtn = document.getElementById('startStopBtn');
    const resetBtn = document.getElementById('resetBtn');
    const simulationCanvas = document.getElementById('simulationCanvas');
    
    // Control inputs
    const magneticFieldInput = document.getElementById('magneticField');
    const coilAreaInput = document.getElementById('coilArea');
    const coilTurnsInput = document.getElementById('coilTurns');
    const rotationSpeedInput = document.getElementById('rotationSpeed');
    const resistanceInput = document.getElementById('resistance');
    const angleInput = document.getElementById('angle');
    
    // Value displays
    const magneticFieldValue = document.getElementById('magneticFieldValue');
    const coilAreaValue = document.getElementById('coilAreaValue');
    const coilTurnsValue = document.getElementById('coilTurnsValue');
    const rotationSpeedValue = document.getElementById('rotationSpeedValue');
    const resistanceValue = document.getElementById('resistanceValue');
    const angleValue = document.getElementById('angleValue');
    
    // Result displays
    const fluxValue = document.getElementById('fluxValue');
    const inducedVoltageValue = document.getElementById('inducedVoltageValue');
    const inducedCurrentValue = document.getElementById('inducedCurrentValue');
    const powerValue = document.getElementById('powerValue');
    const currentDirectionValue = document.getElementById('currentDirectionValue');
    const efficiencyValue = document.getElementById('efficiencyValue');
    
    // Calculator elements
    const calculateBtn = document.getElementById('calculateBtn');
    const calculateEfficiencyBtn = document.getElementById('calculateEfficiencyBtn');
    
    // Quiz elements
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizFeedback = document.getElementById('quizFeedback');
    const questionNumber = document.getElementById('questionNumber');
    const totalQuestions = document.getElementById('totalQuestions');
    const quizScore = document.getElementById('quizScore');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    const restartQuizBtn = document.getElementById('restartQuizBtn');
    
    // Canvas context
    let ctx = simulationCanvas.getContext('2d');
    
    // State variables
    let isSimulationRunning = false;
    let currentQuizQuestion = 0;
    let quizScoreValue = 0;
    let selectedOption = null;
    
    // Initialize the application
    function init() {
        setupEventListeners();
        updateAllDisplays();
        resizeCanvas();
        
        // Set initial values from inputs
        updateSimulationParameters();
    }
    
    // Set up all event listeners
    function setupEventListeners() {
        // Tab navigation
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabId = button.getAttribute('data-tab');
                switchTab(tabId);
            });
        });
        
        // Control inputs
        magneticFieldInput.addEventListener('input', () => {
            magneticFieldValue.textContent = `${magneticFieldInput.value} T`;
            updateSimulationParameters();
            updateResults();
        });
        
        coilAreaInput.addEventListener('input', () => {
            coilAreaValue.textContent = `${coilAreaInput.value} m²`;
            updateSimulationParameters();
            updateResults();
        });
        
        coilTurnsInput.addEventListener('input', () => {
            coilTurnsValue.textContent = coilTurnsInput.value;
            updateSimulationParameters();
            updateResults();
        });
        
        rotationSpeedInput.addEventListener('input', () => {
            rotationSpeedValue.textContent = `${rotationSpeedInput.value} rad/s`;
            updateSimulationParameters();
            updateResults();
        });
        
        resistanceInput.addEventListener('input', () => {
            resistanceValue.textContent = `${resistanceInput.value} Ω`;
            updateSimulationParameters();
            updateResults();
        });
        
        angleInput.addEventListener('input', () => {
            angleValue.textContent = `${angleInput.value}°`;
            updateSimulationParameters();
            updateResults();
        });
        
        // Simulation controls
        startStopBtn.addEventListener('click', toggleSimulation);
        resetBtn.addEventListener('click', resetSimulation);
        
        // Calculator buttons
        calculateBtn.addEventListener('click', calculateInduction);
        calculateEfficiencyBtn.addEventListener('click', calculateEfficiency);
        
        // Quiz buttons
        nextQuestionBtn.addEventListener('click', nextQuestion);
        restartQuizBtn.addEventListener('click', restartQuiz);
        
        // Window resize
        window.addEventListener('resize', resizeCanvas);
        
        // Initialize quiz
        initQuiz();
    }
    
    // Switch between tabs
    function switchTab(tabId) {
        tabButtons.forEach(button => {
            button.classList.remove('active');
            if (button.getAttribute('data-tab') === tabId) {
                button.classList.add('active');
            }
        });
        
        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === tabId) {
                content.classList.add('active');
            }
        });
    }
    
    // Update simulation parameters from inputs
    function updateSimulationParameters() {
        simulation.updateParameters({
            B: parseFloat(magneticFieldInput.value),
            A: parseFloat(coilAreaInput.value),
            N: parseInt(coilTurnsInput.value),
            omega: parseFloat(rotationSpeedInput.value),
            R: parseFloat(resistanceInput.value),
            theta: parseFloat(angleInput.value)
        });
    }
    
    // Update all displays
    function updateAllDisplays() {
        magneticFieldValue.textContent = `${magneticFieldInput.value} T`;
        coilAreaValue.textContent = `${coilAreaInput.value} m²`;
        coilTurnsValue.textContent = coilTurnsInput.value;
        rotationSpeedValue.textContent = `${rotationSpeedInput.value} rad/s`;
        resistanceValue.textContent = `${resistanceInput.value} Ω`;
        angleValue.textContent = `${angleInput.value}°`;
        updateResults();
    }
    
    // Update result displays
    function updateResults() {
        const values = simulation.getCalculatedValues();
        
        fluxValue.textContent = values.flux.toFixed(4);
        inducedVoltageValue.textContent = values.voltage.toFixed(2);
        inducedCurrentValue.textContent = values.current.toFixed(4);
        powerValue.textContent = values.power.toFixed(2);
        currentDirectionValue.textContent = values.direction;
        efficiencyValue.textContent = `${values.efficiency.toFixed(1)}%`;
        
        // Update canvas
        drawSimulation();
    }
    
    // Toggle simulation
    function toggleSimulation() {
        if (isSimulationRunning) {
            simulation.stopSimulation();
            startStopBtn.textContent = 'Démarrer';
            isSimulationRunning = false;
        } else {
            simulation.startSimulation();
            startStopBtn.textContent = 'Arrêter';
            isSimulationRunning = true;
            animateResults();
        }
    }
    
    // Reset simulation
    function resetSimulation() {
        simulation.reset();
        simulation.stopSimulation();
        startStopBtn.textContent = 'Démarrer';
        isSimulationRunning = false;
        angleInput.value = 0;
        angleValue.textContent = '0°';
        updateSimulationParameters();
        updateResults();
    }
    
    // Animate results during simulation
    function animateResults() {
        if (!isSimulationRunning) return;
        
        updateResults();
        requestAnimationFrame(animateResults);
    }
    
    // Resize canvas
    function resizeCanvas() {
        const container = simulationCanvas.parentElement;
        simulationCanvas.width = container.clientWidth;
        simulationCanvas.height = 400;
        drawSimulation();
    }
    
    // Draw simulation on canvas
    function drawSimulation() {
        const width = simulationCanvas.width;
        const height = simulationCanvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        
        // Clear canvas
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, width, height);
        
        // Draw grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        for (let i = 0; i < width; i += 20) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, height);
            ctx.stroke();
        }
        for (let i = 0; i < height; i += 20) {
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(width, i);
            ctx.stroke();
        }
        
        // Draw magnetic field lines (vertical)
        ctx.strokeStyle = 'rgba(79, 195, 247, 0.6)';
        ctx.lineWidth = 2;
        for (let x = centerX - 100; x <= centerX + 100; x += 20) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        
        // Draw coil (rotating)
        const coilSize = 80;
        const thetaRad = simulation.theta * Math.PI / 180;
        
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(thetaRad);
        
        // Coil rectangle
        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 4;
        ctx.strokeRect(-coilSize/2, -coilSize/2, coilSize, coilSize);
        
        // Coil turns
        ctx.strokeStyle = 'rgba(255, 107, 107, 0.5)';
        ctx.lineWidth = 2;
        for (let i = 1; i <= 3; i++) {
            const offset = i * 10;
            ctx.strokeRect(
                -coilSize/2 + offset, 
                -coilSize/2 + offset,
                coilSize - 2 * offset,
                coilSize - 2 * offset
            );
        }
        
        // Normal vector
        ctx.strokeStyle = '#4caf50';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -coilSize/2 - 20);
        ctx.stroke();
        
        // Arrowhead
        ctx.beginPath();
        ctx.moveTo(-5, -coilSize/2 - 30);
        ctx.lineTo(0, -coilSize/2 - 20);
        ctx.lineTo(5, -coilSize/2 - 30);
        ctx.closePath();
        ctx.fillStyle = '#4caf50';
        ctx.fill();
        
        ctx.restore();
        
        // Draw magnetic field label
        ctx.fillStyle = '#4fc3f7';
        ctx.font = '16px Roboto';
        ctx.textAlign = 'center';
        ctx.fillText('B', centerX + 120, 30);
        
        // Draw angle indicator
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '14px Roboto';
        ctx.textAlign = 'center';
        ctx.fillText(`θ = ${simulation.theta.toFixed(1)}°`, centerX, centerY + 120);
        
        // Draw flux indicator
        const values = simulation.getCalculatedValues();
        ctx.fillStyle = values.voltage > 0 ? '#4caf50' : '#ff6b6b';
        ctx.font = 'bold 16px Roboto';
        ctx.textAlign = 'center';
        ctx.fillText(`ε = ${values.voltage.toFixed(2)} V`, centerX, centerY + 140);
        
        // Draw current direction
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '14px Roboto';
        ctx.textAlign = 'center';
        ctx.fillText(`Courant: ${values.direction}`, centerX, centerY + 160);
        
        // Draw coil label
        ctx.fillStyle = 'rgba(255, 107, 107, 0.8)';
        ctx.font = '14px Roboto';
        ctx.textAlign = 'center';
        ctx.fillText('Bobine', centerX, centerY + 180);
    }
    
    // Calculator functions
    function calculateInduction() {
        const B = parseFloat(document.getElementById('calcB').value);
        const A = parseFloat(document.getElementById('calcA').value);
        const N = parseInt(document.getElementById('calcN').value);
        const omega = parseFloat(document.getElementById('calcOmega').value);
        const theta = parseFloat(document.getElementById('calcTheta').value);
        const dt = parseFloat(document.getElementById('calcDt').value);
        
        // Calculate initial flux
        const flux1 = InductionCalculator.calculateFlux(B, A, N, theta);
        
        // Calculate flux after dt seconds (theta increases by omega*dt)
        const theta2 = theta + omega * dt * (180 / Math.PI);
        const flux2 = InductionCalculator.calculateFlux(B, A, N, theta2);
        
        // Calculate delta flux
        const deltaFlux = flux2 - flux1;
        
        // Calculate induced voltage
        const voltage = InductionCalculator.calculateInducedVoltage(N, deltaFlux, dt);
        
        // Update results
        document.getElementById('calcFlux').textContent = `${flux1.toFixed(4)} Wb`;
        document.getElementById('calcDeltaFlux').textContent = `${deltaFlux.toFixed(4)} Wb`;
        document.getElementById('calcVoltage').textContent = `${Math.abs(voltage).toFixed(2)} V`;
    }
    
    function calculateEfficiency() {
        const Pout = parseFloat(document.getElementById('calcPout').value);
        const Pin = parseFloat(document.getElementById('calcPin').value);
        
        const efficiency = InductionCalculator.calculateEfficiency(Pout, Pin);
        const losses = InductionCalculator.calculateLosses(Pin, Pout);
        
        document.getElementById('calcEfficiency').textContent = `${efficiency.toFixed(1)}%`;
        document.getElementById('calcLosses').textContent = `${losses.toFixed(1)} W`;
    }
    
    // Quiz functions
    function initQuiz() {
        currentQuizQuestion = 0;
        quizScoreValue = 0;
        selectedOption = null;
        
        totalQuestions.textContent = quizQuestions.length;
        quizScore.textContent = quizScoreValue;
        
        showQuestion();
    }
    
    function showQuestion() {
        const question = quizQuestions[currentQuizQuestion];
        quizQuestion.textContent = question.question;
        
        quizOptions.innerHTML = '';
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.textContent = option;
            optionElement.dataset.index = index;
            
            optionElement.addEventListener('click', () => {
                selectOption(index);
            });
            
            quizOptions.appendChild(optionElement);
        });
        
        questionNumber.textContent = currentQuizQuestion + 1;
        quizFeedback.textContent = '';
        quizFeedback.className = 'quiz-feedback';
        nextQuestionBtn.style.display = 'none';
        restartQuizBtn.style.display = 'none';
    }
    
    function selectOption(index) {
        selectedOption = index;
        
        // Remove previous selection
        const options = quizOptions.querySelectorAll('.quiz-option');
        options.forEach(option => {
            option.classList.remove('selected', 'correct', 'incorrect');
        });
        
        // Mark selected option
        options[index].classList.add('selected');
        
        // Check answer
        const question = quizQuestions[currentQuizQuestion];
        if (index === question.correctAnswer) {
            options[index].classList.add('correct');
            quizFeedback.textContent = '✓ Bonne réponse !';
            quizFeedback.className = 'quiz-feedback correct';
            quizScoreValue += 20; // 20 points per question
        } else {
            options[index].classList.add('incorrect');
            options[question.correctAnswer].classList.add('correct');
            quizFeedback.textContent = `✗ Mauvaise réponse. La bonne réponse était: ${question.options[question.correctAnswer]}`;
            quizFeedback.className = 'quiz-feedback incorrect';
        }
        
        quizScore.textContent = quizScoreValue;
        nextQuestionBtn.style.display = 'block';
        
        // Check if this is the last question
        if (currentQuizQuestion === quizQuestions.length - 1) {
            restartQuizBtn.style.display = 'block';
        }
    }
    
    function nextQuestion() {
        currentQuizQuestion++;
        selectedOption = null;
        
        if (currentQuizQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            // Quiz completed
            quizQuestion.textContent = 'Quiz terminé !';
            quizOptions.innerHTML = '';
            quizFeedback.textContent = `Votre score final: ${quizScoreValue} points sur ${quizQuestions.length * 20}`;
            quizFeedback.className = 'quiz-feedback';
            nextQuestionBtn.style.display = 'none';
            restartQuizBtn.style.display = 'block';
        }
    }
    
    function restartQuiz() {
        initQuiz();
    }
    
    // Initialize the application
    init();
});
