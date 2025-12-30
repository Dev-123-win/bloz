import * as THREE from 'three';
import { gsap } from 'gsap';
import { levels } from './levels.js';

class Game {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = null;
        this.renderer = null;
        this.block = null;
        this.tiles = [];
        this.currentLevelIndex = 0;
        this.moves = 0;
        this.isAnimating = false;
        this.isLevelComplete = false;
        this.mapData = [];

        // Constants
        this.TILE_SIZE = 1;
        this.BLOCK_HEIGHT = 2;
        this.UPRIGHT = 'UPRIGHT';
        this.LAYING_X = 'LAYING_X';
        this.LAYING_Y = 'LAYING_Y';

        this.init();
    }

    init() {
        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById('webgl-canvas'),
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Camera - Orthographic for isometric feel
        const aspect = window.innerWidth / window.innerHeight;
        const d = 10;
        this.camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 1, 1000);
        this.camera.position.set(20, 20, 20);
        this.camera.lookAt(0, 0, 0);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.left = -20;
        directionalLight.shadow.camera.right = 20;
        directionalLight.shadow.camera.top = 20;
        directionalLight.shadow.camera.bottom = -20;
        this.scene.add(directionalLight);

        // Background
        this.scene.background = new THREE.Color(0x050505);

        // UI
        this.levelDisplay = document.getElementById('level-display');
        this.movesDisplay = document.getElementById('moves-display');
        this.messageContainer = document.getElementById('message-container');

        // Event Listeners
        window.addEventListener('resize', () => this.onResize());

        // Mobile Controls Listeners
        document.querySelectorAll('.d-btn').forEach(btn => {
            const dir = btn.dataset.dir;
            const handleTouch = (e) => {
                e.preventDefault(); // Prevent double firing or scrolling
                if (!this.isAnimating && !this.isLevelComplete) {
                    this.move(dir);
                }
            };
            btn.addEventListener('touchstart', handleTouch, { passive: false });
            btn.addEventListener('click', handleTouch);
        });

        const resetBtn = document.getElementById('reset-btn-mobile');
        if (resetBtn) {
            const handleReset = (e) => {
                e.preventDefault();
                this.loadLevel(this.currentLevelIndex);
            };
            resetBtn.addEventListener('touchstart', handleReset, { passive: false });
            resetBtn.addEventListener('click', handleReset);
        }

        const nextBtn = document.getElementById('next-level-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.nextLevel();
            });
        }

        this.loadLevel(this.currentLevelIndex);
        this.animate();
    }

    loadLevel(index) {
        // Clear previous level
        this.tiles.forEach(tile => this.scene.remove(tile));
        this.tiles = [];
        if (this.block) this.scene.remove(this.block.mesh);

        const levelData = levels[index];
        this.mapData = JSON.parse(JSON.stringify(levelData.map)); // Deep copy to allow modification (bridges)
        this.levelData = levelData;
        this.levelDisplay.innerText = String(index + 1).padStart(2, '0');
        this.moves = 0;
        this.updateUI();
        this.isLevelComplete = false;
        this.messageContainer.classList.add('hidden');

        // Center map
        const mapWidth = this.mapData[0].length;
        const mapHeight = this.mapData.length;
        this.offsetX = -mapWidth / 2;
        this.offsetZ = -mapHeight / 2;

        let startPos = { x: 0, y: 0 };

        for (let y = 0; y < mapHeight; y++) {
            for (let x = 0; x < mapWidth; x++) {
                const type = this.mapData[y][x];
                if (type === 0 && !this.isBridgeTarget(x, y)) continue;

                this.createTile(x, y, type);
                if (type === 8) startPos = { x, y };
            }
        }

        this.createBlock(startPos.x, startPos.y);

        // Adjust camera
        const maxDim = Math.max(mapWidth, mapHeight);
        const d = maxDim * 0.8 + 2;
        const aspect = window.innerWidth / window.innerHeight;
        this.camera.left = -d * aspect;
        this.camera.right = d * aspect;
        this.camera.top = d;
        this.camera.bottom = -d;
        this.camera.updateProjectionMatrix();
        this.camera.position.set(20, 20, 20);
        this.camera.lookAt(0, 0, 0);
    }

    isBridgeTarget(x, y) {
        if (!this.levelData.switches) return false;
        return this.levelData.switches.some(s => s.targets.some(t => t.x === x && t.y === y));
    }

    createTile(x, y, type) {
        const tileGeometry = new THREE.BoxGeometry(0.95, 0.2, 0.95);
        let tileMaterial;
        let isVisible = type !== 0;

        switch (type) {
            case 1: case 8: // Standard / Start
                tileMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
                break;
            case 2: // Fragile (Orange)
                tileMaterial = new THREE.MeshStandardMaterial({ color: 0xffa500 });
                break;
            case 3: // Soft Switch
                tileMaterial = new THREE.MeshStandardMaterial({ color: 0x00f2ff });
                break;
            case 4: // Hard Switch
                tileMaterial = new THREE.MeshStandardMaterial({ color: 0xff00ff });
                break;
            case 9: // Goal
                tileMaterial = new THREE.MeshStandardMaterial({ color: 0x000000, transparent: true, opacity: 0.8 });
                this.createGoalVisuals(x, y);
                break;
            default: // Hidden bridge tile
                tileMaterial = new THREE.MeshStandardMaterial({ color: 0x666666 });
                isVisible = false;
        }

        const tile = new THREE.Mesh(tileGeometry, tileMaterial);
        tile.position.set(x + this.offsetX, -0.1, y + this.offsetZ);
        tile.receiveShadow = true;
        tile.userData = { type, x, y };
        tile.visible = isVisible;
        this.scene.add(tile);
        this.tiles.push(tile);
    }

    createGoalVisuals(x, y) {
        const posX = x + this.offsetX;
        const posZ = y + this.offsetZ;

        // 1. Pulsing Rim
        const rimGeo = new THREE.RingGeometry(0.4, 0.5, 32);
        const rimMat = new THREE.MeshBasicMaterial({ color: 0x00f2ff, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
        const rim = new THREE.Mesh(rimGeo, rimMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(posX, 0.01, posZ);
        this.scene.add(rim);
        this.tiles.push(rim); // So it gets cleared on level change

        gsap.to(rimMat, {
            opacity: 0.2,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
        gsap.to(rim.scale, {
            x: 1.1,
            y: 1.1,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // 2. Particle Beacon (Beam of Light)
        const beaconGeo = new THREE.CylinderGeometry(0.3, 0.3, 20, 32, 1, true);
        const beaconMat = new THREE.MeshBasicMaterial({
            color: 0x00f2ff,
            transparent: true,
            opacity: 0.15,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending
        });
        const beacon = new THREE.Mesh(beaconGeo, beaconMat);
        beacon.position.set(posX, 10, posZ);
        this.scene.add(beacon);
        this.tiles.push(beacon);

        // 3. Floating Icon (Arrow)
        const arrowGeo = new THREE.ConeGeometry(0.2, 0.4, 4);
        const arrowMat = new THREE.MeshBasicMaterial({ color: 0x00f2ff });
        const arrow = new THREE.Mesh(arrowGeo, arrowMat);
        arrow.rotation.x = Math.PI;
        arrow.position.set(posX, 2, posZ);
        this.scene.add(arrow);
        this.tiles.push(arrow);

        gsap.to(arrow.position, {
            y: 2.3,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
        gsap.to(arrow.rotation, {
            y: Math.PI * 2,
            duration: 4,
            repeat: -1,
            ease: "none"
        });
    }

    createBlock(gridX, gridY) {
        const geometry = new THREE.BoxGeometry(1, 2, 1);
        const material = new THREE.MeshStandardMaterial({
            color: 0xE0E0E0,
            roughness: 0.3,
            metalness: 0.5
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        // The block is at (gridX, gridY) standing upright
        // In 3D: x = gridX, z = gridY, y = BLOCK_HEIGHT/2
        this.block = {
            mesh: mesh,
            x: gridX,
            y: gridY,
            state: this.UPRIGHT
        };

        this.updateBlockPosition();
        this.scene.add(this.block.mesh);
    }

    updateBlockPosition() {
        if (this.block.state === this.UPRIGHT) {
            this.block.mesh.position.set(this.block.x + this.offsetX, 1, this.block.y + this.offsetZ);
            this.block.mesh.scale.set(1, 1, 1);
            this.block.mesh.rotation.set(0, 0, 0);
        } else if (this.block.state === this.LAYING_X) {
            this.block.mesh.position.set(this.block.x + this.offsetX + 0.5, 0.5, this.block.y + this.offsetZ);
            this.block.mesh.rotation.set(0, 0, Math.PI / 2);
        } else if (this.block.state === this.LAYING_Y) {
            this.block.mesh.position.set(this.block.x + this.offsetX, 0.5, this.block.y + this.offsetZ + 0.5);
            this.block.mesh.rotation.set(Math.PI / 2, 0, 0);
        }
    }

    handleInput(e) {
        if (this.isAnimating || this.isLevelComplete) {
            if (this.isLevelComplete && e.code === 'Space') {
                this.nextLevel();
            }
            if (e.code === 'KeyR') this.loadLevel(this.currentLevelIndex);
            return;
        }

        switch (e.key) {
            case 'ArrowUp': this.move('UP'); break;
            case 'ArrowDown': this.move('DOWN'); break;
            case 'ArrowLeft': this.move('LEFT'); break;
            case 'ArrowRight': this.move('RIGHT'); break;
            case 'r': case 'R': this.loadLevel(this.currentLevelIndex); break;
        }
    }

    move(direction) {
        let nextState = this.block.state;
        let nextX = this.block.x;
        let nextY = this.block.y;
        let axis = '';
        let angle = 0;
        let pivotPos = new THREE.Vector3();

        // Calculate next state and position
        if (this.block.state === this.UPRIGHT) {
            if (direction === 'LEFT') {
                nextState = this.LAYING_X; nextX -= 2; axis = 'z'; angle = Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX - 0.5, 0, this.block.y + this.offsetZ);
            } else if (direction === 'RIGHT') {
                nextState = this.LAYING_X; nextX += 1; axis = 'z'; angle = -Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX + 0.5, 0, this.block.y + this.offsetZ);
            } else if (direction === 'UP') {
                nextState = this.LAYING_Y; nextY -= 2; axis = 'x'; angle = -Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX, 0, this.block.y + this.offsetZ - 0.5);
            } else if (direction === 'DOWN') {
                nextState = this.LAYING_Y; nextY += 1; axis = 'x'; angle = Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX, 0, this.block.y + this.offsetZ + 0.5);
            }
        } else if (this.block.state === this.LAYING_X) {
            if (direction === 'LEFT') {
                nextState = this.UPRIGHT; nextX -= 1; axis = 'z'; angle = Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX, 0, this.block.y + this.offsetZ);
            } else if (direction === 'RIGHT') {
                nextState = this.UPRIGHT; nextX += 2; axis = 'z'; angle = -Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX + 1, 0, this.block.y + this.offsetZ);
            } else if (direction === 'UP') {
                nextState = this.LAYING_X; nextY -= 1; axis = 'x'; angle = -Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX + 0.5, 0, this.block.y + this.offsetZ - 0.5);
            } else if (direction === 'DOWN') {
                nextState = this.LAYING_X; nextY += 1; axis = 'x'; angle = Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX + 0.5, 0, this.block.y + this.offsetZ + 0.5);
            }
        } else if (this.block.state === this.LAYING_Y) {
            if (direction === 'LEFT') {
                nextState = this.LAYING_Y; nextX -= 1; axis = 'z'; angle = Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX - 0.5, 0, this.block.y + this.offsetZ + 0.5);
            } else if (direction === 'RIGHT') {
                nextState = this.LAYING_Y; nextX += 1; axis = 'z'; angle = -Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX + 0.5, 0, this.block.y + this.offsetZ + 0.5);
            } else if (direction === 'UP') {
                nextState = this.UPRIGHT; nextY -= 1; axis = 'x'; angle = -Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX, 0, this.block.y + this.offsetZ);
            } else if (direction === 'DOWN') {
                nextState = this.UPRIGHT; nextY += 2; axis = 'x'; angle = Math.PI / 2;
                pivotPos.set(this.block.x + this.offsetX, 0, this.block.y + this.offsetZ + 1);
            }
        }

        this.animateRoll(nextX, nextY, nextState, pivotPos, axis, angle);
    }

    animateRoll(nextX, nextY, nextState, pivotPos, axis, angle) {
        this.isAnimating = true;
        this.moves++;
        this.updateUI();

        // Pivot logic
        const pivot = new THREE.Object3D();
        pivot.position.copy(pivotPos);
        this.scene.add(pivot);
        pivot.attach(this.block.mesh);

        const duration = 0.25;
        const targetRotation = {};
        targetRotation[axis] = angle;

        gsap.to(pivot.rotation, {
            ...targetRotation,
            duration: duration,
            ease: "power1.inOut",
            onComplete: () => {
                // Detach from pivot and update state
                this.scene.attach(this.block.mesh);
                this.scene.remove(pivot);

                this.block.x = nextX;
                this.block.y = nextY;
                this.block.state = nextState;
                this.updateBlockPosition(); // Sanitize position

                this.checkCollision();
                this.isAnimating = false;
            }
        });
    }

    checkCollision() {
        const x = this.block.x;
        const y = this.block.y;
        const state = this.block.state;

        // Tiles the block is occupying
        let occupiedCoords = [];
        if (state === this.UPRIGHT) {
            occupiedCoords.push({ x, y });
        } else if (state === this.LAYING_X) {
            occupiedCoords.push({ x, y }, { x: x + 1, y });
        } else if (state === this.LAYING_Y) {
            occupiedCoords.push({ x, y }, { x, y: y + 1 });
        }

        let isOffMap = false;
        let onFragile = false;
        let onGoal = false;
        let bridgeOverGoal = false;

        for (const coord of occupiedCoords) {
            const tile = this.tiles.find(t => t.userData && t.userData.x === coord.x && t.userData.y === coord.y);

            if (!tile || (!tile.visible && tile.userData.type !== 9)) {
                isOffMap = true;
                break;
            }

            const type = tile.userData.type;
            if (type === 2 && state === this.UPRIGHT) {
                onFragile = true;
            }
            if (type === 9) {
                if (state === this.UPRIGHT) {
                    onGoal = true;
                } else {
                    bridgeOverGoal = true;
                }
            }

            // Check Switches
            if (type === 3) { // Soft Switch
                this.toggleBridges(coord.x, coord.y);
            } else if (type === 4 && state === this.UPRIGHT) { // Hard Switch
                this.toggleBridges(coord.x, coord.y);
            }
        }

        if (isOffMap || onFragile) {
            this.handleFail();
        } else if (onGoal) {
            this.handleWin();
        } else if (bridgeOverGoal) {
            this.handleBridgeOverGoal();
        }
    }

    handleBridgeOverGoal() {
        // Visual feedback: small bump/shake
        gsap.to(this.block.mesh.position, {
            y: 0.7,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });

        // UI feedback
        const msg = document.getElementById('message-subtext');
        const oldText = msg.innerText;
        msg.innerText = "You must stand upright to fit!";
        msg.style.color = "#00f2ff";
        setTimeout(() => {
            msg.innerText = oldText;
            msg.style.color = "";
        }, 2000);
    }

    toggleBridges(switchX, switchY) {
        if (!this.levelData.switches) return;
        const sw = this.levelData.switches.find(s => s.x === switchX && s.y === switchY);
        if (!sw) return;

        sw.targets.forEach(target => {
            const tile = this.tiles.find(t => t.userData.x === target.x && t.userData.y === target.y);
            if (tile) {
                tile.visible = !tile.visible;
                // Add a small animation for bridge appearing
                if (tile.visible) {
                    tile.position.y = -0.5;
                    gsap.to(tile.position, { y: -0.1, duration: 0.3 });
                }
            }
        });
    }

    sendToFlutter(type, data) {
        if (window.AppBridge) {
            window.AppBridge.postMessage(JSON.stringify({ type, ...data }));
        }
    }

    handleFail() {
        this.isAnimating = true;
        this.sendToFlutter('LEVEL_FAIL', { level: this.currentLevelIndex + 1 });

        gsap.to(this.block.mesh.position, {
            y: -5,
            duration: 0.5,
            ease: "power2.in",
            onComplete: () => {
                this.loadLevel(this.currentLevelIndex);
                this.isAnimating = false;
            }
        });
    }

    handleWin() {
        this.isLevelComplete = true;
        this.messageContainer.classList.remove('hidden');
        document.getElementById('message-text').innerText = "LEVEL COMPLETE";

        this.sendToFlutter('LEVEL_COMPLETE', {
            level: this.currentLevelIndex + 1,
            moves: this.moves
        });

        // Win animation
        gsap.to(this.block.mesh.position, {
            y: -2,
            duration: 0.8,
            ease: "bounce.out"
        });

        gsap.to(this.camera.position, {
            x: this.block.mesh.position.x + 5,
            y: 10,
            z: this.block.mesh.position.z + 5,
            duration: 1
        });
    }

    nextLevel() {
        this.currentLevelIndex++;
        if (this.currentLevelIndex >= levels.length) {
            this.currentLevelIndex = 0; // Loop or game end
            document.getElementById('message-text').innerText = "ALL LEVELS BEATEN!";
            document.getElementById('message-subtext').innerText = "Press SPACE to restart";
        } else {
            this.loadLevel(this.currentLevelIndex);
        }
    }

    updateUI() {
        this.movesDisplay.innerText = this.moves;
    }

    onResize() {
        const aspect = window.innerWidth / window.innerHeight;
        const d = 10;
        this.camera.left = -d * aspect;
        this.camera.right = d * aspect;
        this.camera.top = d;
        this.camera.bottom = -d;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.renderer.render(this.scene, this.camera);
    }
}

window.game = new Game();
