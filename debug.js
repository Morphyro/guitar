// Sistema de Debug para Guitar Hero Animator
let debugPanel = null;
let debugVisible = false;
let animationParams = {
    // Estado da animação
    state: 'play',
    
    // Parâmetros do braço direito
    rightArm: {
        position: { x: 0.3, y: 1.7, z: -0.05 },
        rotationZ: { base: 0.6, amplitude: 0, speed: 0.5 },
        rotationX: { base: -0.3, amplitude: 0, speed: 8 },
        rotationY: { base: -0.2, amplitude: 0.05, speed: 8 }
    },
    
    // Parâmetros do antebraço direito
    rightForearm: {
        position: { x: 0, y: -0.5, z: 0 },
        rotationX: { base: -1, amplitude: 0, speed: 0 },
        rotationZ: { base: -5.35, amplitude: -4, speed: 0 },
        rotationY: { base: 0.3, amplitude: 0.3, speed: 0 }
    },
    
    // Parâmetros do braço esquerdo
    leftArm: {
        position: { x: -0.3, y: 1.8, z: 0.35 },
        rotationZ: { base: 0.5, amplitude: 0.15, speed: 4 },
        rotationX: { base: -0.3, amplitude: 0, speed: 4 },
        rotationY: { base: 0.1, amplitude: 0.05, speed: 4 }
    },
    
    // Parâmetros do antebraço esquerdo
    leftForearm: {
        position: { x: 0, y: -0.5, z: 0 },
        rotationX: { base: -0.8, amplitude: 0, speed: 4 },
        rotationZ: { base: 1, amplitude: 0.05, speed: 4 },
        rotationY: { base: 1, amplitude: 0.03, speed: 4 }
    },
    
    // Parâmetros do corpo
    body: {
        rotationY: { amplitude: 0.1, speed: 2 },
        positionY: { amplitude: 0.05, speed: 3 },
        rotationX: { amplitude: 0, speed: 3 }
    },
    
    // Parâmetros da guitarra
    guitar: {
        rotationZ: { base: -1.2, amplitude: 0.05, speed: 2 },
        rotationY: { base: 0, amplitude: 0, speed: 5 }
    },
    
    // Velocidade geral
    timeSpeed: 1.0
};

function createDebugPanel() {
    debugPanel = document.createElement('div');
    debugPanel.id = 'debugPanel';
    debugPanel.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        width: 450px;
        max-height: 90vh;
        overflow-y: auto;
        background: linear-gradient(135deg, rgba(10, 10, 26, 0.98), rgba(26, 10, 42, 0.98));
        color: #ffffff;
        padding: 0;
        border-radius: 15px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        font-size: 13px;
        display: none;
        z-index: 1000;
        border: 2px solid #ff1744;
        box-shadow: 0 8px 32px rgba(255, 23, 68, 0.3), 
                    0 0 20px rgba(0, 255, 255, 0.1);
        backdrop-filter: blur(10px);
    `;
    
    // CSS para scrollbar personalizada
    const style = document.createElement('style');
    style.textContent = `
        #debugPanel::-webkit-scrollbar {
            width: 8px;
        }
        #debugPanel::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 10px;
        }
        #debugPanel::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, #ff1744, #ff4569);
            border-radius: 10px;
        }
        #debugPanel::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(180deg, #ff4569, #ff6b8a);
        }
        .debug-section {
            background: rgba(0, 0, 0, 0.3);
            margin: 10px;
            padding: 15px;
            border-radius: 10px;
            border-left: 4px solid #00ffff;
            transition: all 0.3s ease;
        }
        .debug-section:hover {
            background: rgba(0, 0, 0, 0.5);
            border-left-color: #ff1744;
            transform: translateX(5px);
        }
        .debug-section-title {
            color: #00ffff;
            margin: 0 0 12px 0;
            font-size: 16px;
            font-weight: bold;
            text-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .debug-control-group {
            background: rgba(255, 255, 255, 0.05);
            padding: 10px;
            margin: 8px 0;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .debug-control-row {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 8px;
            margin: 6px 0;
        }
        .debug-label {
            display: block;
            font-size: 11px;
            color: #aaa;
            margin-bottom: 4px;
            font-weight: 500;
        }
        .debug-input {
            width: 100%;
            padding: 6px 8px;
            background: rgba(0, 0, 0, 0.5);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 5px;
            color: #fff;
            font-size: 12px;
            transition: all 0.2s;
        }
        .debug-input:focus {
            outline: none;
            border-color: #00ffff;
            box-shadow: 0 0 8px rgba(0, 255, 255, 0.3);
            background: rgba(0, 0, 0, 0.7);
        }
        .debug-button {
            padding: 10px 20px;
            background: linear-gradient(135deg, #ff1744, #ff4569);
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            font-size: 13px;
            transition: all 0.3s;
            box-shadow: 0 4px 15px rgba(255, 23, 68, 0.4);
            margin: 5px;
        }
        .debug-button:hover {
            background: linear-gradient(135deg, #ff4569, #ff6b8a);
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(255, 23, 68, 0.6);
        }
        .debug-button:active {
            transform: translateY(0);
        }
        .debug-button.active {
            background: linear-gradient(135deg, #00ffff, #00bcd4);
            box-shadow: 0 4px 15px rgba(0, 255, 255, 0.4);
        }
        .debug-header {
            background: linear-gradient(135deg, rgba(255, 23, 68, 0.3), rgba(0, 255, 255, 0.3));
            padding: 20px;
            border-radius: 15px 15px 0 0;
            border-bottom: 2px solid #ff1744;
            text-align: center;
        }
        .debug-header h2 {
            margin: 0;
            color: #fff;
            font-size: 22px;
            text-shadow: 0 0 20px rgba(255, 23, 68, 0.8);
        }
        .debug-header p {
            margin: 8px 0 0 0;
            font-size: 11px;
            color: #aaa;
        }
        .debug-footer {
            padding: 15px;
            border-top: 2px solid #ff1744;
            text-align: center;
        }
        .slider-container {
            margin: 10px 0;
        }
        .slider-label {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
            color: #fff;
            font-size: 12px;
        }
        .slider {
            width: 100%;
            height: 6px;
            border-radius: 3px;
            background: rgba(0, 0, 0, 0.5);
            outline: none;
            -webkit-appearance: none;
        }
        .slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: linear-gradient(135deg, #ff1744, #ff4569);
            cursor: pointer;
            box-shadow: 0 0 10px rgba(255, 23, 68, 0.6);
        }
        .slider::-moz-range-thumb {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: linear-gradient(135deg, #ff1744, #ff4569);
            cursor: pointer;
            border: none;
            box-shadow: 0 0 10px rgba(255, 23, 68, 0.6);
        }
    `;
    document.head.appendChild(style);
    
    debugPanel.innerHTML = `
        <div class="debug-header">
            <h2>🎸 Debug Panel</h2>
            <p>Pressione <strong>P</strong> para mostrar/esconder</p>
        </div>
        
        <div style="padding: 15px;">
            <div class="debug-section">
                <h3 class="debug-section-title">⚡ Estado da Animação</h3>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button class="debug-button" id="btnIdle" onclick="setAnimationState('idle')">Idle</button>
                    <button class="debug-button active" id="btnPlay" onclick="setAnimationState('play')">Play</button>
                    <button class="debug-button" id="btnSolo" onclick="setAnimationState('solo')">Solo</button>
                </div>
            </div>
            
            <div class="debug-section">
                <h3 class="debug-section-title">⏱️ Velocidade Geral</h3>
                <div class="slider-container">
                    <div class="slider-label">
                        <span>Velocidade</span>
                        <span id="timeSpeedValue">1.0x</span>
                    </div>
                    <input type="range" id="timeSpeed" class="slider" min="0" max="3" step="0.1" value="1" 
                           oninput="updateTimeSpeed(this.value)">
                </div>
            </div>
            
            <div class="debug-section">
                <h3 class="debug-section-title">💪 Braço Direito</h3>
                <div class="debug-control-group">
                    <div class="debug-label">Posição</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">X</label>
                            <input type="number" id="rightArmPosX" class="debug-input" step="0.1" value="0.3" onchange="updateRightArmPosX(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Y</label>
                            <input type="number" id="rightArmPosY" class="debug-input" step="0.1" value="1.7" onchange="updateRightArmPosY(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Z</label>
                            <input type="number" id="rightArmPosZ" class="debug-input" step="0.1" value="-0.05" onchange="updateRightArmPosZ(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Z</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="rightArmZBase" class="debug-input" step="0.1" value="0.6" onchange="updateRightArmZBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="rightArmZAmplitude" class="debug-input" step="0.01" value="0" onchange="updateRightArmZAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="rightArmZSpeed" class="debug-input" step="0.1" value="0.5" onchange="updateRightArmZSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação X</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="rightArmXBase" class="debug-input" step="0.1" value="-0.3" onchange="updateRightArmXBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="rightArmXAmplitude" class="debug-input" step="0.01" value="0" onchange="updateRightArmXAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="rightArmXSpeed" class="debug-input" step="0.1" value="8" onchange="updateRightArmXSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Y</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="rightArmYBase" class="debug-input" step="0.1" value="-0.2" onchange="updateRightArmYBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="rightArmYAmplitude" class="debug-input" step="0.01" value="0.05" onchange="updateRightArmYAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="rightArmYSpeed" class="debug-input" step="0.1" value="8" onchange="updateRightArmYSpeed(this.value)">
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="debug-section">
                <h3 class="debug-section-title">🦾 Antebraço Direito</h3>
                <div class="debug-control-group">
                    <div class="debug-label">Posição</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">X</label>
                            <input type="number" id="rightForearmPosX" class="debug-input" step="0.1" value="0" onchange="updateRightForearmPosX(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Y</label>
                            <input type="number" id="rightForearmPosY" class="debug-input" step="0.1" value="-0.5" onchange="updateRightForearmPosY(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Z</label>
                            <input type="number" id="rightForearmPosZ" class="debug-input" step="0.1" value="0" onchange="updateRightForearmPosZ(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação X</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="rightForearmXBase" class="debug-input" step="0.1" value="-1" onchange="updateRightForearmXBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="rightForearmXAmplitude" class="debug-input" step="0.01" value="0" onchange="updateRightForearmXAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="rightForearmXSpeed" class="debug-input" step="0.1" value="0" onchange="updateRightForearmXSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Z</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="rightForearmZBase" class="debug-input" step="0.1" value="-5.35" onchange="updateRightForearmZBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="rightForearmZAmplitude" class="debug-input" step="0.01" value="-4" onchange="updateRightForearmZAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="rightForearmZSpeed" class="debug-input" step="0.1" value="0" onchange="updateRightForearmZSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Y</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="rightForearmYBase" class="debug-input" step="0.1" value="0.3" onchange="updateRightForearmYBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="rightForearmYAmplitude" class="debug-input" step="0.01" value="0.3" onchange="updateRightForearmYAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="rightForearmYSpeed" class="debug-input" step="0.1" value="0" onchange="updateRightForearmYSpeed(this.value)">
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="debug-section">
                <h3 class="debug-section-title">💪 Braço Esquerdo</h3>
                <div class="debug-control-group">
                    <div class="debug-label">Posição</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">X</label>
                            <input type="number" id="leftArmPosX" class="debug-input" step="0.1" value="-0.3" onchange="updateLeftArmPosX(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Y</label>
                            <input type="number" id="leftArmPosY" class="debug-input" step="0.1" value="1.8" onchange="updateLeftArmPosY(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Z</label>
                            <input type="number" id="leftArmPosZ" class="debug-input" step="0.1" value="0.35" onchange="updateLeftArmPosZ(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Z</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="leftArmZBase" class="debug-input" step="0.1" value="0.5" onchange="updateLeftArmZBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="leftArmZAmplitude" class="debug-input" step="0.01" value="0.15" onchange="updateLeftArmZAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="leftArmZSpeed" class="debug-input" step="0.1" value="4" onchange="updateLeftArmZSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação X</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="leftArmXBase" class="debug-input" step="0.1" value="-0.3" onchange="updateLeftArmXBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="leftArmXAmplitude" class="debug-input" step="0.01" value="0" onchange="updateLeftArmXAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="leftArmXSpeed" class="debug-input" step="0.1" value="4" onchange="updateLeftArmXSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Y</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="leftArmYBase" class="debug-input" step="0.1" value="0.1" onchange="updateLeftArmYBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="leftArmYAmplitude" class="debug-input" step="0.01" value="0.05" onchange="updateLeftArmYAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="leftArmYSpeed" class="debug-input" step="0.1" value="4" onchange="updateLeftArmYSpeed(this.value)">
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="debug-section">
                <h3 class="debug-section-title">🦾 Antebraço Esquerdo</h3>
                <div class="debug-control-group">
                    <div class="debug-label">Posição</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">X</label>
                            <input type="number" id="leftForearmPosX" class="debug-input" step="0.1" value="0" onchange="updateLeftForearmPosX(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Y</label>
                            <input type="number" id="leftForearmPosY" class="debug-input" step="0.1" value="-0.5" onchange="updateLeftForearmPosY(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Z</label>
                            <input type="number" id="leftForearmPosZ" class="debug-input" step="0.1" value="0" onchange="updateLeftForearmPosZ(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação X</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="leftForearmXBase" class="debug-input" step="0.1" value="-0.8" onchange="updateLeftForearmXBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="leftForearmXAmplitude" class="debug-input" step="0.01" value="0" onchange="updateLeftForearmXAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="leftForearmXSpeed" class="debug-input" step="0.1" value="4" onchange="updateLeftForearmXSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Z</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="leftForearmZBase" class="debug-input" step="0.1" value="1" onchange="updateLeftForearmZBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="leftForearmZAmplitude" class="debug-input" step="0.01" value="0.05" onchange="updateLeftForearmZAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="leftForearmZSpeed" class="debug-input" step="0.1" value="4" onchange="updateLeftForearmZSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Y</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="leftForearmYBase" class="debug-input" step="0.1" value="1" onchange="updateLeftForearmYBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="leftForearmYAmplitude" class="debug-input" step="0.01" value="0.03" onchange="updateLeftForearmYAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="leftForearmYSpeed" class="debug-input" step="0.1" value="4" onchange="updateLeftForearmYSpeed(this.value)">
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="debug-section">
                <h3 class="debug-section-title">👤 Corpo</h3>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Y</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="bodyRotationYAmplitude" class="debug-input" step="0.01" value="0.1" onchange="updateBodyRotationYAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="bodyRotationYSpeed" class="debug-input" step="0.1" value="2" onchange="updateBodyRotationYSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Posição Y</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="bodyPositionYAmplitude" class="debug-input" step="0.01" value="0.05" onchange="updateBodyPositionYAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="bodyPositionYSpeed" class="debug-input" step="0.1" value="3" onchange="updateBodyPositionYSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação X</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="bodyRotationXAmplitude" class="debug-input" step="0.01" value="0" onchange="updateBodyRotationXAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="bodyRotationXSpeed" class="debug-input" step="0.1" value="3" onchange="updateBodyRotationXSpeed(this.value)">
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="debug-section">
                <h3 class="debug-section-title">🎸 Guitarra</h3>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Z</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="guitarZBase" class="debug-input" step="0.1" value="-1.2" onchange="updateGuitarZBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="guitarZAmplitude" class="debug-input" step="0.01" value="0.05" onchange="updateGuitarZAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="guitarZSpeed" class="debug-input" step="0.1" value="2" onchange="updateGuitarZSpeed(this.value)">
                        </div>
                    </div>
                </div>
                <div class="debug-control-group">
                    <div class="debug-label">Rotação Y</div>
                    <div class="debug-control-row">
                        <div>
                            <label class="debug-label">Base</label>
                            <input type="number" id="guitarYBase" class="debug-input" step="0.1" value="0" onchange="updateGuitarYBase(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Amplitude</label>
                            <input type="number" id="guitarYAmplitude" class="debug-input" step="0.01" value="0" onchange="updateGuitarYAmplitude(this.value)">
                        </div>
                        <div>
                            <label class="debug-label">Speed</label>
                            <input type="number" id="guitarYSpeed" class="debug-input" step="0.1" value="5" onchange="updateGuitarYSpeed(this.value)">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="debug-footer">
            <button class="debug-button" onclick="resetToDefaults()" style="width: 100%;">🔄 Resetar para Padrões</button>
        </div>
    `;
    
    document.body.appendChild(debugPanel);
    
    // Adicionar listener para tecla P
    document.addEventListener('keydown', function(event) {
        if (event.key === 'p' || event.key === 'P') {
            toggleDebugPanel();
        }
    });
}

function toggleDebugPanel() {
    debugVisible = !debugVisible;
    if (debugPanel) {
        debugPanel.style.display = debugVisible ? 'block' : 'none';
    }
}

// Funções de atualização dos parâmetros
function setAnimationState(state) {
    animationParams.state = state;
    if (window.changeAnimation) {
        window.changeAnimation(state);
    }
    
    // Atualizar botões ativos
    document.getElementById('btnIdle').classList.toggle('active', state === 'idle');
    document.getElementById('btnPlay').classList.toggle('active', state === 'play');
    document.getElementById('btnSolo').classList.toggle('active', state === 'solo');
}

function updateTimeSpeed(value) {
    animationParams.timeSpeed = parseFloat(value);
    document.getElementById('timeSpeedValue').textContent = parseFloat(value).toFixed(1) + 'x';
}

// Funções para posição do braço direito
function updateRightArmPosX(value) { animationParams.rightArm.position.x = parseFloat(value); }
function updateRightArmPosY(value) { animationParams.rightArm.position.y = parseFloat(value); }
function updateRightArmPosZ(value) { animationParams.rightArm.position.z = parseFloat(value); }

// Funções para braço direito
function updateRightArmZBase(value) { animationParams.rightArm.rotationZ.base = parseFloat(value); }
function updateRightArmZAmplitude(value) { animationParams.rightArm.rotationZ.amplitude = parseFloat(value); }
function updateRightArmZSpeed(value) { animationParams.rightArm.rotationZ.speed = parseFloat(value); }
function updateRightArmXBase(value) { animationParams.rightArm.rotationX.base = parseFloat(value); }
function updateRightArmXAmplitude(value) { animationParams.rightArm.rotationX.amplitude = parseFloat(value); }
function updateRightArmXSpeed(value) { animationParams.rightArm.rotationX.speed = parseFloat(value); }
function updateRightArmYBase(value) { animationParams.rightArm.rotationY.base = parseFloat(value); }
function updateRightArmYAmplitude(value) { animationParams.rightArm.rotationY.amplitude = parseFloat(value); }
function updateRightArmYSpeed(value) { animationParams.rightArm.rotationY.speed = parseFloat(value); }

// Funções para posição do antebraço direito
function updateRightForearmPosX(value) { animationParams.rightForearm.position.x = parseFloat(value); }
function updateRightForearmPosY(value) { animationParams.rightForearm.position.y = parseFloat(value); }
function updateRightForearmPosZ(value) { animationParams.rightForearm.position.z = parseFloat(value); }

// Funções para antebraço direito
function updateRightForearmXBase(value) { animationParams.rightForearm.rotationX.base = parseFloat(value); }
function updateRightForearmXAmplitude(value) { animationParams.rightForearm.rotationX.amplitude = parseFloat(value); }
function updateRightForearmXSpeed(value) { animationParams.rightForearm.rotationX.speed = parseFloat(value); }
function updateRightForearmZBase(value) { animationParams.rightForearm.rotationZ.base = parseFloat(value); }
function updateRightForearmZAmplitude(value) { animationParams.rightForearm.rotationZ.amplitude = parseFloat(value); }
function updateRightForearmZSpeed(value) { animationParams.rightForearm.rotationZ.speed = parseFloat(value); }
function updateRightForearmYBase(value) { animationParams.rightForearm.rotationY.base = parseFloat(value); }
function updateRightForearmYAmplitude(value) { animationParams.rightForearm.rotationY.amplitude = parseFloat(value); }
function updateRightForearmYSpeed(value) { animationParams.rightForearm.rotationY.speed = parseFloat(value); }

// Funções para posição do braço esquerdo
function updateLeftArmPosX(value) { animationParams.leftArm.position.x = parseFloat(value); }
function updateLeftArmPosY(value) { animationParams.leftArm.position.y = parseFloat(value); }
function updateLeftArmPosZ(value) { animationParams.leftArm.position.z = parseFloat(value); }

// Funções para braço esquerdo
function updateLeftArmZBase(value) { animationParams.leftArm.rotationZ.base = parseFloat(value); }
function updateLeftArmZAmplitude(value) { animationParams.leftArm.rotationZ.amplitude = parseFloat(value); }
function updateLeftArmZSpeed(value) { animationParams.leftArm.rotationZ.speed = parseFloat(value); }
function updateLeftArmXBase(value) { animationParams.leftArm.rotationX.base = parseFloat(value); }
function updateLeftArmXAmplitude(value) { animationParams.leftArm.rotationX.amplitude = parseFloat(value); }
function updateLeftArmXSpeed(value) { animationParams.leftArm.rotationX.speed = parseFloat(value); }
function updateLeftArmYBase(value) { animationParams.leftArm.rotationY.base = parseFloat(value); }
function updateLeftArmYAmplitude(value) { animationParams.leftArm.rotationY.amplitude = parseFloat(value); }
function updateLeftArmYSpeed(value) { animationParams.leftArm.rotationY.speed = parseFloat(value); }

// Funções para posição do antebraço esquerdo
function updateLeftForearmPosX(value) { animationParams.leftForearm.position.x = parseFloat(value); }
function updateLeftForearmPosY(value) { animationParams.leftForearm.position.y = parseFloat(value); }
function updateLeftForearmPosZ(value) { animationParams.leftForearm.position.z = parseFloat(value); }

// Funções para antebraço esquerdo
function updateLeftForearmXBase(value) { animationParams.leftForearm.rotationX.base = parseFloat(value); }
function updateLeftForearmXAmplitude(value) { animationParams.leftForearm.rotationX.amplitude = parseFloat(value); }
function updateLeftForearmXSpeed(value) { animationParams.leftForearm.rotationX.speed = parseFloat(value); }
function updateLeftForearmZBase(value) { animationParams.leftForearm.rotationZ.base = parseFloat(value); }
function updateLeftForearmZAmplitude(value) { animationParams.leftForearm.rotationZ.amplitude = parseFloat(value); }
function updateLeftForearmZSpeed(value) { animationParams.leftForearm.rotationZ.speed = parseFloat(value); }
function updateLeftForearmYBase(value) { animationParams.leftForearm.rotationY.base = parseFloat(value); }
function updateLeftForearmYAmplitude(value) { animationParams.leftForearm.rotationY.amplitude = parseFloat(value); }
function updateLeftForearmYSpeed(value) { animationParams.leftForearm.rotationY.speed = parseFloat(value); }

// Funções para corpo
function updateBodyRotationYAmplitude(value) { animationParams.body.rotationY.amplitude = parseFloat(value); }
function updateBodyRotationYSpeed(value) { animationParams.body.rotationY.speed = parseFloat(value); }
function updateBodyPositionYAmplitude(value) { animationParams.body.positionY.amplitude = parseFloat(value); }
function updateBodyPositionYSpeed(value) { animationParams.body.positionY.speed = parseFloat(value); }
function updateBodyRotationXAmplitude(value) { animationParams.body.rotationX.amplitude = parseFloat(value); }
function updateBodyRotationXSpeed(value) { animationParams.body.rotationX.speed = parseFloat(value); }

// Funções para guitarra
function updateGuitarZBase(value) { animationParams.guitar.rotationZ.base = parseFloat(value); }
function updateGuitarZAmplitude(value) { animationParams.guitar.rotationZ.amplitude = parseFloat(value); }
function updateGuitarZSpeed(value) { animationParams.guitar.rotationZ.speed = parseFloat(value); }
function updateGuitarYBase(value) { animationParams.guitar.rotationY.base = parseFloat(value); }
function updateGuitarYAmplitude(value) { animationParams.guitar.rotationY.amplitude = parseFloat(value); }
function updateGuitarYSpeed(value) { animationParams.guitar.rotationY.speed = parseFloat(value); }

function resetToDefaults() {
    // Resetar para valores padrão do estado 'play'
    animationParams = {
        state: 'play',
        rightArm: {
            position: { x: 0.3, y: 1.7, z: -0.05 },
            rotationZ: { base: 0.6, amplitude: 0, speed: 0.5 },
            rotationX: { base: -0.3, amplitude: 0, speed: 8 },
            rotationY: { base: -0.2, amplitude: 0.05, speed: 8 }
        },
        rightForearm: {
            position: { x: 0, y: -0.5, z: 0 },
            rotationX: { base: -1, amplitude: 0, speed: 0 },
            rotationZ: { base: -5.35, amplitude: -4, speed: 0 },
            rotationY: { base: 0.3, amplitude: 0.3, speed: 0 }
        },
        leftArm: {
            position: { x: -0.3, y: 1.8, z: 0.35 },
            rotationZ: { base: 0.5, amplitude: 0.15, speed: 4 },
            rotationX: { base: -0.3, amplitude: 0, speed: 4 },
            rotationY: { base: 0.1, amplitude: 0.05, speed: 4 }
        },
        leftForearm: {
            position: { x: 0, y: -0.5, z: 0 },
            rotationX: { base: -0.8, amplitude: 0, speed: 4 },
            rotationZ: { base: 1, amplitude: 0.05, speed: 4 },
            rotationY: { base: 1, amplitude: 0.03, speed: 4 }
        },
        body: {
            rotationY: { amplitude: 0.1, speed: 2 },
            positionY: { amplitude: 0.05, speed: 3 },
            rotationX: { amplitude: 0, speed: 3 }
        },
        guitar: {
            rotationZ: { base: -1.2, amplitude: 0.05, speed: 2 },
            rotationY: { base: 0, amplitude: 0, speed: 5 }
        },
        timeSpeed: 1.0
    };
    
    // Atualizar todos os campos do formulário
    document.getElementById('timeSpeed').value = 1;
    document.getElementById('timeSpeedValue').textContent = '1.0x';
    
    // Atualizar campos de posição do braço direito
    document.getElementById('rightArmPosX').value = 0.3;
    document.getElementById('rightArmPosY').value = 1.7;
    document.getElementById('rightArmPosZ').value = -0.05;
    
    // Atualizar campos do braço direito
    document.getElementById('rightArmZBase').value = 0.6;
    document.getElementById('rightArmZAmplitude').value = 0;
    document.getElementById('rightArmZSpeed').value = 0.5;
    document.getElementById('rightArmXBase').value = -0.3;
    document.getElementById('rightArmXAmplitude').value = 0;
    document.getElementById('rightArmXSpeed').value = 8;
    document.getElementById('rightArmYBase').value = -0.2;
    document.getElementById('rightArmYAmplitude').value = 0.05;
    document.getElementById('rightArmYSpeed').value = 8;
    
    // Atualizar campos de posição do antebraço direito
    document.getElementById('rightForearmPosX').value = 0;
    document.getElementById('rightForearmPosY').value = -0.5;
    document.getElementById('rightForearmPosZ').value = 0;
    
    // Atualizar campos do antebraço direito
    document.getElementById('rightForearmXBase').value = -1;
    document.getElementById('rightForearmXAmplitude').value = 0;
    document.getElementById('rightForearmXSpeed').value = 0;
    document.getElementById('rightForearmZBase').value = -5.35;
    document.getElementById('rightForearmZAmplitude').value = -4;
    document.getElementById('rightForearmZSpeed').value = 0;
    document.getElementById('rightForearmYBase').value = 0.3;
    document.getElementById('rightForearmYAmplitude').value = 0.3;
    document.getElementById('rightForearmYSpeed').value = 0;
    
    // Atualizar campos de posição do braço esquerdo
    document.getElementById('leftArmPosX').value = -0.3;
    document.getElementById('leftArmPosY').value = 1.8;
    document.getElementById('leftArmPosZ').value = 0.35;
    
    // Atualizar campos do braço esquerdo
    document.getElementById('leftArmZBase').value = 0.5;
    document.getElementById('leftArmZAmplitude').value = 0.15;
    document.getElementById('leftArmZSpeed').value = 4;
    document.getElementById('leftArmXBase').value = -0.3;
    document.getElementById('leftArmXAmplitude').value = 0;
    document.getElementById('leftArmXSpeed').value = 4;
    document.getElementById('leftArmYBase').value = 0.1;
    document.getElementById('leftArmYAmplitude').value = 0.05;
    document.getElementById('leftArmYSpeed').value = 4;
    
    // Atualizar campos de posição do antebraço esquerdo
    document.getElementById('leftForearmPosX').value = 0;
    document.getElementById('leftForearmPosY').value = -0.5;
    document.getElementById('leftForearmPosZ').value = 0;
    
    // Atualizar campos do antebraço esquerdo
    document.getElementById('leftForearmXBase').value = -0.8;
    document.getElementById('leftForearmXAmplitude').value = 0;
    document.getElementById('leftForearmXSpeed').value = 4;
    document.getElementById('leftForearmZBase').value = 1;
    document.getElementById('leftForearmZAmplitude').value = 0.05;
    document.getElementById('leftForearmZSpeed').value = 4;
    document.getElementById('leftForearmYBase').value = 1;
    document.getElementById('leftForearmYAmplitude').value = 0.03;
    document.getElementById('leftForearmYSpeed').value = 4;
    
    // Atualizar campos do corpo
    document.getElementById('bodyRotationYAmplitude').value = 0.1;
    document.getElementById('bodyRotationYSpeed').value = 2;
    document.getElementById('bodyPositionYAmplitude').value = 0.05;
    document.getElementById('bodyPositionYSpeed').value = 3;
    document.getElementById('bodyRotationXAmplitude').value = 0;
    document.getElementById('bodyRotationXSpeed').value = 3;
    
    // Atualizar campos da guitarra
    document.getElementById('guitarZBase').value = -1.2;
    document.getElementById('guitarZAmplitude').value = 0.05;
    document.getElementById('guitarZSpeed').value = 2;
    document.getElementById('guitarYBase').value = 0;
    document.getElementById('guitarYAmplitude').value = 0;
    document.getElementById('guitarYSpeed').value = 5;
    
    // Atualizar estado dos botões
    setAnimationState('play');
}

// Exportar funções para uso global
window.setAnimationState = setAnimationState;
window.updateTimeSpeed = updateTimeSpeed;
window.updateRightArmPosX = updateRightArmPosX;
window.updateRightArmPosY = updateRightArmPosY;
window.updateRightArmPosZ = updateRightArmPosZ;
window.updateRightArmZBase = updateRightArmZBase;
window.updateRightArmZAmplitude = updateRightArmZAmplitude;
window.updateRightArmZSpeed = updateRightArmZSpeed;
window.updateRightArmXBase = updateRightArmXBase;
window.updateRightArmXAmplitude = updateRightArmXAmplitude;
window.updateRightArmXSpeed = updateRightArmXSpeed;
window.updateRightArmYBase = updateRightArmYBase;
window.updateRightArmYAmplitude = updateRightArmYAmplitude;
window.updateRightArmYSpeed = updateRightArmYSpeed;
window.updateRightForearmPosX = updateRightForearmPosX;
window.updateRightForearmPosY = updateRightForearmPosY;
window.updateRightForearmPosZ = updateRightForearmPosZ;
window.updateRightForearmXBase = updateRightForearmXBase;
window.updateRightForearmXAmplitude = updateRightForearmXAmplitude;
window.updateRightForearmXSpeed = updateRightForearmXSpeed;
window.updateRightForearmZBase = updateRightForearmZBase;
window.updateRightForearmZAmplitude = updateRightForearmZAmplitude;
window.updateRightForearmZSpeed = updateRightForearmZSpeed;
window.updateRightForearmYBase = updateRightForearmYBase;
window.updateRightForearmYAmplitude = updateRightForearmYAmplitude;
window.updateRightForearmYSpeed = updateRightForearmYSpeed;
window.updateLeftArmPosX = updateLeftArmPosX;
window.updateLeftArmPosY = updateLeftArmPosY;
window.updateLeftArmPosZ = updateLeftArmPosZ;
window.updateLeftArmZBase = updateLeftArmZBase;
window.updateLeftArmZAmplitude = updateLeftArmZAmplitude;
window.updateLeftArmZSpeed = updateLeftArmZSpeed;
window.updateLeftArmXBase = updateLeftArmXBase;
window.updateLeftArmXAmplitude = updateLeftArmXAmplitude;
window.updateLeftArmXSpeed = updateLeftArmXSpeed;
window.updateLeftArmYBase = updateLeftArmYBase;
window.updateLeftArmYAmplitude = updateLeftArmYAmplitude;
window.updateLeftArmYSpeed = updateLeftArmYSpeed;
window.updateLeftForearmPosX = updateLeftForearmPosX;
window.updateLeftForearmPosY = updateLeftForearmPosY;
window.updateLeftForearmPosZ = updateLeftForearmPosZ;
window.updateLeftForearmXBase = updateLeftForearmXBase;
window.updateLeftForearmXAmplitude = updateLeftForearmXAmplitude;
window.updateLeftForearmXSpeed = updateLeftForearmXSpeed;
window.updateLeftForearmZBase = updateLeftForearmZBase;
window.updateLeftForearmZAmplitude = updateLeftForearmZAmplitude;
window.updateLeftForearmZSpeed = updateLeftForearmZSpeed;
window.updateLeftForearmYBase = updateLeftForearmYBase;
window.updateLeftForearmYAmplitude = updateLeftForearmYAmplitude;
window.updateLeftForearmYSpeed = updateLeftForearmYSpeed;
window.updateBodyRotationYAmplitude = updateBodyRotationYAmplitude;
window.updateBodyRotationYSpeed = updateBodyRotationYSpeed;
window.updateBodyPositionYAmplitude = updateBodyPositionYAmplitude;
window.updateBodyPositionYSpeed = updateBodyPositionYSpeed;
window.updateBodyRotationXAmplitude = updateBodyRotationXAmplitude;
window.updateBodyRotationXSpeed = updateBodyRotationXSpeed;
window.updateGuitarZBase = updateGuitarZBase;
window.updateGuitarZAmplitude = updateGuitarZAmplitude;
window.updateGuitarZSpeed = updateGuitarZSpeed;
window.updateGuitarYBase = updateGuitarYBase;
window.updateGuitarYAmplitude = updateGuitarYAmplitude;
window.updateGuitarYSpeed = updateGuitarYSpeed;
window.resetToDefaults = resetToDefaults;
window.toggleDebugPanel = toggleDebugPanel;
window.createDebugPanel = createDebugPanel;
window.getAnimationParams = function() { return animationParams; };
