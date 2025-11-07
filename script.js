// 获取画布和上下文
const canvas = document.getElementById('giftCanvas');
const ctx = canvas.getContext('2d');
const audio = document.getElementById('bgMusic');

// 设置画布尺寸（响应式）
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// 颜色定义
const WHITE = '#ffffff';
const PINK = '#ffc0cb';
const BLACK = '#000000';
const COLORS = [
    '#ff0000', '#00ff00', '#0000ff',
    '#ffff00', '#ff00ff', '#00ffff'
];

// 爱心形状数据（适配不同屏幕尺寸）
function getHeartPoints(centerX, centerY, scale = 1) {
    return [
        [centerX, centerY - 100 * scale], [centerX + 50 * scale, centerY - 50 * scale],
        [centerX, centerY], [centerX - 50 * scale, centerY - 50 * scale],
        [centerX, centerY - 100 * scale], [centerX + 50 * scale, centerY - 50 * scale],
        [centerX + 100 * scale, centerY], [centerX + 50 * scale, centerY + 50 * scale],
        [centerX, centerY + 100 * scale], [centerX - 50 * scale, centerY + 50 * scale],
        [centerX - 100 * scale, centerY], [centerX - 50 * scale, centerY - 50 * scale],
        [centerX - 100 * scale, centerY], [centerX - 150 * scale, centerY + 50 * scale],
        [centerX - 200 * scale, centerY + 100 * scale], [centerX - 150 * scale, centerY + 150 * scale],
        [centerX - 100 * scale, centerY + 200 * scale], [centerX - 50 * scale, centerY + 150 * scale],
        [centerX, centerY + 200 * scale], [centerX - 50 * scale, centerY + 150 * scale],
        [centerX - 100 * scale, centerY + 200 * scale], [centerX - 150 * scale, centerY + 250 * scale],
        [centerX - 200 * scale, centerY + 300 * scale], [centerX - 150 * scale, centerY + 350 * scale],
        [centerX - 100 * scale, centerY + 400 * scale], [centerX - 50 * scale, centerY + 350 * scale],
        [centerX, centerY + 400 * scale], [centerX - 50 * scale, centerY + 350 * scale],
        [centerX - 100 * scale, centerY + 400 * scale], [centerX - 150 * scale, centerY + 350 * scale],
        [centerX - 200 * scale, centerY + 300 * scale], [centerX - 150 * scale, centerY + 250 * scale],
        [centerX - 100 * scale, centerY + 200 * scale], [centerX - 50 * scale, centerY + 150 * scale],
        [centerX, centerY + 200 * scale], [centerX - 50 * scale, centerY + 150 * scale],
        [centerX, centerY + 200 * scale], [centerX + 50 * scale, centerY + 150 * scale],
        [centerX + 100 * scale, centerY + 200 * scale], [centerX + 50 * scale, centerY + 150 * scale],
        [centerX + 100 * scale, centerY + 200 * scale], [centerX + 150 * scale, centerY + 150 * scale],
        [centerX + 200 * scale, centerY + 200 * scale], [centerX + 150 * scale, centerY + 150 * scale],
        [centerX + 200 * scale, centerY + 200 * scale], [centerX + 250 * scale, centerY + 150 * scale],
        [centerX + 300 * scale, centerY + 200 * scale], [centerX + 250 * scale, centerY + 150 * scale],
        [centerX + 300 * scale, centerY + 200 * scale], [centerX + 250 * scale, centerY + 250 * scale],
        [centerX + 200 * scale, centerY + 300 * scale], [centerX + 250 * scale, centerY + 350 * scale],
        [centerX + 300 * scale, centerY + 400 * scale], [centerX + 250 * scale, centerY + 350 * scale],
        [centerX + 200 * scale, centerY + 300 * scale], [centerX + 150 * scale, centerY + 250 * scale],
        [centerX + 200 * scale, centerY + 200 * scale], [centerX + 150 * scale, centerY + 150 * scale],
        [centerX + 100 * scale, centerY + 200 * scale], [centerX + 50 * scale, centerY + 150 * scale],
        [centerX + 100 * scale, centerY + 200 * scale], [centerX + 50 * scale, centerY + 250 * scale],
        [centerX, centerY + 300 * scale], [centerX - 50 * scale, centerY + 250 * scale],
        [centerX, centerY + 200 * scale], [centerX - 50 * scale, centerY + 150 * scale],
        [centerX - 100 * scale, centerY + 200 * scale], [centerX - 50 * scale, centerY + 150 * scale],
        [centerX - 100 * scale, centerY + 200 * scale], [centerX - 150 * scale, centerY + 150 * scale],
        [centerX - 200 * scale, centerY + 200 * scale], [centerX - 150 * scale, centerY + 150 * scale],
        [centerX - 200 * scale, centerY + 200 * scale], [centerX - 250 * scale, centerY + 150 * scale],
        [centerX - 300 * scale, centerY + 200 * scale], [centerX - 250 * scale, centerY + 150 * scale],
        [centerX - 300 * scale, centerY + 200 * scale], [centerX - 250 * scale, centerY + 250 * scale],
        [centerX - 200 * scale, centerY + 300 * scale], [centerX - 250 * scale, centerY + 350 * scale],
        [centerX - 300 * scale, centerY + 400 * scale], [centerX - 250 * scale, centerY + 350 * scale],
        [centerX - 200 * scale, centerY + 400 * scale], [centerX - 250 * scale, centerY + 350 * scale],
        [centerX - 300 * scale, centerY + 400 * scale], [centerX - 250 * scale, centerY + 350 * scale],
        [centerX - 200 * scale, centerY + 300 * scale], [centerX - 250 * scale, centerY + 250 * scale],
        [centerX - 300 * scale, centerY + 200 * scale], [centerX - 250 * scale, centerY + 150 * scale],
        [centerX - 200 * scale, centerY + 200 * scale], [centerX - 250 * scale, centerY + 150 * scale],
        [centerX - 200 * scale, centerY + 200 * scale], [centerX - 150 * scale, centerY + 150 * scale],
        [centerX - 100 * scale, centerY + 200 * scale], [centerX - 150 * scale, centerY + 150 * scale],
        [centerX - 100 * scale, centerY + 200 * scale], [centerX - 50 * scale, centerY + 150 * scale],
        [centerX, centerY + 200 * scale]
    ];
}

// 祝福消息
const blessings = [
    "保持好心情", "别熬夜", "好好爱自己", "多喝水", "顺顺利利",
    "一切都会好", "加油呀", "记得微笑", "平安喜乐", "照顾好自己",
    "天冷了多穿衣服", "我想你了", "天天开心", "注意休息", "好好吃饭"
];

// 消息类
class Message {
    constructor(text, x, y) {
        this.text = text;
        this.x = x;
        this.y = y;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.speed = 0.5 + Math.random() * 1.5;
        this.angle = Math.random() * 360;
        this.rotateSpeed = -1 + Math.random() * 2;
        this.scale = 0.8 + Math.random() * 0.4;
        this.rotation = 0;
        this.active = true;
    }

    update() {
        this.rotation += this.rotateSpeed;
        this.angle += 0.5;
        this.x += this.speed * Math.cos(this.angle * Math.PI / 180);
        this.y += this.speed * Math.sin(this.angle * Math.PI / 180);

        // 检查是否超出屏幕
        if (this.x < -50 || this.x > canvas.width + 50 ||
            this.y < -50 || this.y > canvas.height + 50) {
            this.active = false;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.scale(this.scale, this.scale);
        ctx.fillStyle = this.color;
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
    }
}

// 状态控制
let state = 1; // 1: 弹窗, 2: 生成爱心, 3: 等待, 4: 飘散
let startTime = Date.now();
let messages = [];
let messageIndex = 0;
let heartPoints = [];

// 初始化
function init() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = Math.min(canvas.width, canvas.height) / 1200; // 自适应缩放
    heartPoints = getHeartPoints(centerX, centerY, scale);
    
    // 播放音乐（需用户交互后才能播放，浏览器限制）
    canvas.addEventListener('click', () => {
        audio.play().catch(e => console.log('需要用户交互才能播放音乐'));
    }, { once: true });
}

// 渲染函数
function render() {
    // 清空画布
    ctx.fillStyle = WHITE;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const now = Date.now();
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    if (state === 1) {
        // 显示弹窗
        const boxWidth = Math.min(400, canvas.width - 40);
        const boxHeight = 200;
        const x = centerX - boxWidth / 2;
        const y = centerY - boxHeight / 2;

        // 弹窗背景
        ctx.fillStyle = PINK;
        ctx.roundRect(x, y, boxWidth, boxHeight, 10);
        ctx.fill();

        // 弹窗边框
        ctx.strokeStyle = WHITE;
        ctx.lineWidth = 2;
        ctx.roundRect(x, y, boxWidth, boxHeight, 10);
        ctx.stroke();

        // 文字
        ctx.fillStyle = BLACK;
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('您有一份立冬礼物，确定要打开吗？', centerX, y + 50);

        // 按钮
        const btnWidth = 200;
        const btnHeight = 50;
        const btnX = centerX - btnWidth / 2;
        const btnY = y + 120;
        ctx.fillStyle = PINK;
        ctx.roundRect(btnX, btnY, btnWidth, btnHeight, 25);
        ctx.fill();
        ctx.fillStyle = WHITE;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('确定', centerX, btnY + btnHeight / 2);

        // 点击按钮进入下一步
        canvas.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;
            if (clickX >= btnX && clickX <= btnX + btnWidth &&
                clickY >= btnY && clickY <= btnY + btnHeight) {
                state = 2;
                startTime = now;
            }
        }, { once: true });

    } else if (state === 2) {
        // 绘制半透明爱心背景
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = PINK;
        ctx.beginPath();
        heartPoints.forEach((point, i) => {
            const [x, y] = point;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 逐步生成爱心弹幕
        if (messageIndex < heartPoints.length && (now - startTime) > 100) {
            const [x, y] = heartPoints[messageIndex];
            const text = blessings[Math.floor(Math.random() * blessings.length)];
            messages.push(new Message(text, x, y));
            messageIndex++;
            startTime = now;
        }

        // 绘制所有消息
        messages.forEach(msg => msg.draw());

        // 检查是否完成爱心形状
        if (messageIndex >= heartPoints.length) {
            state = 3;
            startTime = now;
        }

    } else if (state === 3) {
        // 保持爱心形状2秒
        ctx.save();
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = PINK;
        ctx.beginPath();
        heartPoints.forEach((point, i) => {
            const [x, y] = point;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        messages.forEach(msg => msg.draw());

        if (now - startTime > 2000) {
            state = 4;
            startTime = now;
        }

    } else if (state === 4) {
        // 弹幕飘散效果
        ctx.save();
        ctx.globalAlpha = 0.1;
        ctx.fillStyle = PINK;
        ctx.beginPath();
        heartPoints.forEach((point, i) => {
            const [x, y] = point;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // 更新并绘制所有消息
        messages = messages.filter(msg => {
            msg.update();
            msg.draw();
            return msg.active;
        });

        // 所有弹幕消失后重新开始
        if (messages.length === 0) {
            state = 1;
            messageIndex = 0;
            messages = [];
            startTime = now;
        }
    }

    requestAnimationFrame(render);
}

// 启动
init();
render();