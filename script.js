// ============================================
// ALL DOBLENG TOOLS - FAISDOBLENG (FULL REAL)
// ============================================

(function() {
    'use strict';

    // ===== SOUND EFFECT =====
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let soundEnabled = true;

    function playClick() {
        if (!soundEnabled) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.frequency.value = 800;
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
            osc.start(audioCtx.currentTime);
            osc.stop(audioCtx.currentTime + 0.08);
        } catch(e) {}
    }

    // ===== TABS =====
    const tabs = document.querySelectorAll('#tabs button');
    const panels = {
        fakewa: document.getElementById('panel-fakewa'),
        fakebca: document.getElementById('panel-fakebca'),
        fakeff: document.getElementById('panel-fakeff'),
        fakeffduo: document.getElementById('panel-fakeffduo')
    };

    tabs.forEach(btn => {
        btn.addEventListener('click', function() {
            playClick();
            tabs.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            Object.keys(panels).forEach(key => {
                panels[key].classList.toggle('active', key === this.dataset.tab);
            });
        });
    });

    // ===== TOAST =====
    const toast = document.getElementById('toast');
    let toastTimeout;

    function showToast(msg, type = '') {
        playClick();
        if (toastTimeout) { clearTimeout(toastTimeout); toast.classList.remove('show','error','success'); }
        toast.textContent = msg;
        toast.className = 'toast ' + type;
        void toast.offsetWidth;
        toast.classList.add('show');
        toastTimeout = setTimeout(() => { toast.classList.remove('show'); toastTimeout = null; }, 3500);
    }

    // ===== RIPPLE =====
    function addRipple(e) {
        const btn = e.currentTarget;
        if (btn.disabled) return;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }

    document.querySelectorAll('.btn').forEach(b => b.addEventListener('click', addRipple));

    // ============================================
    // FAKE WA (REALISTIS - SEPERTI NOTIF WA)
    // ============================================
    document.getElementById('btnFakeWA').addEventListener('click', async function() {
        playClick();
        const username = document.getElementById('wa_username').value.trim() || 'ZennzXD 💫';
        const chat = document.getElementById('wa_chat').value.trim() || 'Haii sayangg...';
        const tanggal = document.getElementById('wa_tanggal').value.trim() || 'Senin, 6 Maret';
        const jam = document.getElementById('wa_jam').value.trim() || '6.39';
        const ppurl = document.getElementById('wa_ppurl').value.trim() || 'https://uploader.zenzxz.dpdns.org/uploads/1772884412595.jpeg';

        this.disabled = true; this.classList.add('loading');
        showToast('⏳ Membuat Fake WA...', '');

        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = 1080; canvas.height = 1920;
            
            // Background gelap seperti notif WA
            ctx.fillStyle = '#0a0a0a';
            ctx.fillRect(0,0,canvas.width,canvas.height);
            
            // Garis status bar
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(0, 0, canvas.width, 60);
            ctx.fillStyle = '#888';
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText('🔋 100%', canvas.width - 30, 30);
            
            // ===== NOTIF CARD =====
            const cardX = 40, cardY = 120, cardW = 1000, cardH = 300;
            
            // Shadow card
            ctx.shadowColor = 'rgba(0,0,0,0.5)';
            ctx.shadowBlur = 30;
            ctx.fillStyle = '#1a1a2a';
            ctx.roundRect(cardX, cardY, cardW, cardH, 20);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // Border card
            ctx.strokeStyle = '#2a2a3a';
            ctx.lineWidth = 1;
            ctx.roundRect(cardX, cardY, cardW, cardH, 20);
            ctx.stroke();
            
            // === Profile Picture ===
            const ppSize = 70, ppX = cardX + 20, ppY = cardY + 20;
            try {
                const ppResp = await fetch(ppurl); 
                const ppBlob = await ppResp.blob();
                const ppImg = await createImageBitmap(ppBlob);
                ctx.save(); 
                ctx.beginPath(); 
                ctx.arc(ppX + ppSize/2, ppY + ppSize/2, ppSize/2, 0, Math.PI*2); 
                ctx.closePath(); 
                ctx.clip();
                ctx.drawImage(ppImg, ppX, ppY, ppSize, ppSize); 
                ctx.restore();
            } catch(e) {
                ctx.fillStyle = '#2a2a4a';
                ctx.beginPath();
                ctx.arc(ppX + ppSize/2, ppY + ppSize/2, ppSize/2, 0, Math.PI*2);
                ctx.fill();
                ctx.fillStyle = '#888';
                ctx.font = '30px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('👤', ppX + ppSize/2, ppY + ppSize/2 + 5);
            }
            
            // Nama
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(username, ppX + ppSize + 20, ppY + 5);
            
            // Waktu
            ctx.fillStyle = '#666';
            ctx.font = '16px sans-serif';
            ctx.fillText(jam, ppX + ppSize + 20, ppY + 38);
            
            // Pesan
            ctx.fillStyle = '#aaa';
            ctx.font = '20px sans-serif';
            ctx.fillText(chat, ppX + 15, ppY + ppSize + 20);
            
            // ===== Tanggal di atas =====
            ctx.fillStyle = '#444';
            ctx.font = '18px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(tanggal, canvas.width/2, cardY - 15);
            
            const dataUrl = canvas.toDataURL('image/png');
            document.getElementById('waResultImg').src = dataUrl;
            document.getElementById('waPreview').classList.add('show');
            document.getElementById('waDownloadBtn').onclick = function() {
                const link = document.createElement('a'); link.download = 'fake_wa.png'; link.href = dataUrl; link.click(); playClick();
            };
            showToast('✅ Fake WA berhasil!', 'success');
        } catch(err) { showToast('❌ Error: ' + err.message, 'error'); }
        this.disabled = false; this.classList.remove('loading');
    });

    // ============================================
    // FAKE BCA (REALISTIS - SEPERTI M-BCA)
    // ============================================
    document.getElementById('btnFakeBCA').addEventListener('click', async function() {
        playClick();
        const nama = document.getElementById('bca_nama').value.trim() || 'RIN IMUP';
        const rek = document.getElementById('bca_rek').value.trim() || '111 - 222 - 3333';
        const saldo = document.getElementById('bca_saldo').value.trim() || '1,000,000';
        this.disabled = true; this.classList.add('loading');
        showToast('⏳ Membuat Fake BCA...', '');

        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = 1080; canvas.height = 1920;
            
            // Background BCA (biru tua)
            const grad = ctx.createLinearGradient(0,0,0,canvas.height);
            grad.addColorStop(0, '#0a1a3a'); grad.addColorStop(1, '#06122a');
            ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width,canvas.height);
            
            // Header BCA
            ctx.fillStyle = '#1a3a5a';
            ctx.fillRect(0, 0, canvas.width, 80);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('🏦 BCA Mobile', 30, 40);
            ctx.fillStyle = '#4a7a9a';
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText('🔔', canvas.width - 30, 40);
            
            // Card utama
            ctx.shadowColor = 'rgba(0,50,100,0.3)';
            ctx.shadowBlur = 30;
            ctx.fillStyle = '#0d1f3a';
            ctx.roundRect(40, 110, 1000, 800, 20);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // Logo BCA
            ctx.fillStyle = '#1a4a7a';
            ctx.font = 'bold 32px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText('BCA', 70, 140);
            ctx.fillStyle = '#2a6a9a';
            ctx.font = '16px sans-serif';
            ctx.fillText('Mobile Banking', 160, 148);
            
            // Garis
            ctx.strokeStyle = '#1a3a5a';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(70, 200);
            ctx.lineTo(980, 200);
            ctx.stroke();
            
            // ===== Nama =====
            ctx.fillStyle = '#6a8aaa';
            ctx.font = '16px sans-serif';
            ctx.textBaseline = 'top';
            ctx.fillText('Nama Nasabah', 70, 220);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 30px sans-serif';
            ctx.fillText(nama.toUpperCase(), 70, 255);
            
            // ===== No Rekening =====
            ctx.fillStyle = '#6a8aaa';
            ctx.font = '16px sans-serif';
            ctx.fillText('No. Rekening', 70, 330);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText(rek, 70, 365);
            
            // ===== Saldo =====
            ctx.fillStyle = '#6a8aaa';
            ctx.font = '16px sans-serif';
            ctx.fillText('Saldo', 70, 440);
            ctx.fillStyle = '#4ade80';
            ctx.font = 'bold 44px sans-serif';
            ctx.fillText('Rp ' + saldo, 70, 475);
            
            // ===== Mutasi =====
            ctx.fillStyle = '#1a3a5a';
            ctx.font = '16px sans-serif';
            ctx.fillText('Mutasi Terakhir', 70, 560);
            
            const mutations = [
                { desc: 'Transfer Masuk', amount: '+ Rp 500.000', date: '02/04/2024' },
                { desc: 'Pembayaran QRIS', amount: '- Rp 25.000', date: '03/04/2024' },
                { desc: 'Transfer Keluar', amount: '- Rp 100.000', date: '04/04/2024' }
            ];
            
            mutations.forEach((m, i) => {
                const y = 595 + i * 50;
                ctx.fillStyle = '#3a5a7a';
                ctx.font = '16px sans-serif';
                ctx.textBaseline = 'top';
                ctx.fillText('▸ ' + m.desc, 90, y);
                ctx.fillStyle = m.amount.includes('+') ? '#4ade80' : '#ff6b6b';
                ctx.textAlign = 'right';
                ctx.fillText(m.amount, 960, y);
                ctx.fillStyle = '#4a6a7a';
                ctx.font = '14px sans-serif';
                ctx.textAlign = 'left';
                ctx.fillText(m.date, 90, y + 30);
            });
            
            // Footer
            ctx.fillStyle = '#1a3a5a';
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText('Aplikasi BCA Mobile • Versi 4.2.1', canvas.width/2, canvas.height - 40);
            
            const dataUrl = canvas.toDataURL('image/png');
            document.getElementById('bcaResultImg').src = dataUrl;
            document.getElementById('bcaPreview').classList.add('show');
            document.getElementById('bcaDownloadBtn').onclick = function() {
                const link = document.createElement('a'); link.download = 'fake_bca.png'; link.href = dataUrl; link.click(); playClick();
            };
            showToast('✅ Fake BCA berhasil!', 'success');
        } catch(err) { showToast('❌ Error: ' + err.message, 'error'); }
        this.disabled = false; this.classList.remove('loading');
    });

    // ============================================
    // FAKE FF (REALISTIS - LOBBY FF)
    // ============================================
    const ffTemplates = [
        { id: 1, url: 'https://cloud-fukushima.vercel.app/uploader/8fjhd6ftps.jpg' },
        { id: 2, url: 'https://cloud-fukushima.vercel.app/uploader/oz8hb4ow75.jpg' },
        { id: 3, url: 'https://cloud-fukushima.vercel.app/uploader/tvz1cie8df.jpg' },
        { id: 4, url: 'https://cloud-fukushima.vercel.app/uploader/yo9sg4vmo3.jpg' },
        { id: 5, url: 'https://files.catbox.moe/cuatgd.jpg' },
        { id: 6, url: 'https://files.catbox.moe/kfl1lb.jpg' },
        { id: 7, url: 'https://files.catbox.moe/8vyh2k.jpg' },
        { id: 8, url: 'https://files.catbox.moe/jxzw2r.jpg' },
        { id: 9, url: 'https://files.catbox.moe/mmgua4.jpg' },
        { id: 10, url: 'https://files.catbox.moe/rcgn6z.jpg' },
        { id: 11, url: 'https://files.catbox.moe/v2np8h.jpg' }
    ];

    let selectedFF = 1;

    const ffGrid = document.getElementById('ffGrid');
    ffTemplates.forEach(t => {
        const div = document.createElement('div');
        div.className = 'ff-item' + (t.id === selectedFF ? ' active' : '');
        div.innerHTML = `<img src="${t.url}" loading="lazy"><span>${t.id}</span>`;
        div.onclick = function() {
            playClick();
            document.querySelectorAll('.ff-item').forEach(el => el.classList.remove('active'));
            this.classList.add('active');
            selectedFF = t.id;
        };
        ffGrid.appendChild(div);
    });

    document.getElementById('btnFakeFF').addEventListener('click', async function() {
        playClick();
        const name = document.getElementById('ff_name').value.trim() || 'Kyuu Depeloger';
        const template = ffTemplates.find(t => t.id === selectedFF);
        if (!template) { showToast('❌ Pilih template!', 'error'); return; }
        
        this.disabled = true; this.classList.add('loading');
        showToast('⏳ Membuat Fake FF...', '');

        try {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            await new Promise((resolve, reject) => {
                img.onload = resolve; img.onerror = reject;
                img.src = template.url;
            });
            
            const canvas = document.createElement('canvas');
            canvas.width = img.width || 1080;
            canvas.height = img.height || 1920;
            const ctx = canvas.getContext('2d');
            
            // === 1. Gambar background template ===
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            // === 2. Overlay gelap di bagian bawah ===
            const grad = ctx.createLinearGradient(0, canvas.height * 0.65, 0, canvas.height);
            grad.addColorStop(0, 'rgba(0,0,0,0)');
            grad.addColorStop(1, 'rgba(0,0,0,0.85)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, canvas.height * 0.65, canvas.width, canvas.height * 0.35);
            
            // === 3. Card lobby FF ===
            const cardY = canvas.height * 0.78;
            const cardH = canvas.height * 0.18;
            
            ctx.shadowColor = 'rgba(255,215,0,0.3)';
            ctx.shadowBlur = 30;
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.roundRect(canvas.width * 0.05, cardY, canvas.width * 0.9, cardH, 16);
            ctx.fill();
            ctx.shadowBlur = 0;
            
            // Border emas
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 3;
            ctx.roundRect(canvas.width * 0.05, cardY, canvas.width * 0.9, cardH, 16);
            ctx.stroke();
            
            // === 4. Nama Player ===
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0,0,0,0.9)';
            ctx.shadowBlur = 20;
            
            const fontSize = name.length <= 6 ? 52 : name.length <= 10 ? 40 : 32;
            ctx.fillStyle = '#FFD700';
            ctx.font = `bold ${fontSize}px sans-serif`;
            ctx.fillText(name.toUpperCase(), canvas.width/2, cardY + cardH/2 - 10);
            
            // === 5. Subtitle ===
            ctx.shadowBlur = 10;
            ctx.fillStyle = '#FF6B00';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('★ PLAYER ★', canvas.width/2, cardY + cardH/2 + fontSize/2 + 15);
            
            // === 6. Rank & Level ===
            ctx.shadowBlur = 0;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillStyle = 'rgba(255,215,0,0.8)';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText('🏆 HEROIC', 30, 30);
            ctx.fillStyle = '#aaa';
            ctx.font = '18px sans-serif';
            ctx.fillText('Level 85', 30, 70);
            
            // === 7. Icon FF ===
            ctx.textAlign = 'right';
            ctx.textBaseline = 'bottom';
            ctx.fillStyle = 'rgba(255,215,0,0.15)';
            ctx.font = '80px sans-serif';
            ctx.fillText('🔥', canvas.width - 30, canvas.height - 30);
            
            const dataUrl = canvas.toDataURL('image/png');
            document.getElementById('ffResultImg').src = dataUrl;
            document.getElementById('ffPreview').classList.add('show');
            document.getElementById('ffDownloadBtn').onclick = function() {
                const link = document.createElement('a');
                link.download = 'fake_ff.png';
                link.href = dataUrl;
                link.click();
                playClick();
            };
            showToast('✅ Fake FF berhasil!', 'success');
        } catch(err) {
            showToast('❌ Error: ' + err.message, 'error');
            console.error(err);
        }
        this.disabled = false; this.classList.remove('loading');
    });

    // ============================================
    // FAKE FF DUO (REALISTIS)
    // ============================================
    document.getElementById('btnFakeFFDuo').addEventListener('click', async function() {
        playClick();
        const name1 = document.getElementById('ffduo_name1').value.trim() || 'Erine';
        const name2 = document.getElementById('ffduo_name2').value.trim() || 'Lynx';
        this.disabled = true; this.classList.add('loading');
        showToast('⏳ Membuat Fake FF Duo...', '');

        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = 1080; canvas.height = 1920;
            
            // Background
            const grad = ctx.createLinearGradient(0,0,0,canvas.height);
            grad.addColorStop(0, '#0a0a1a'); grad.addColorStop(0.5, '#1a1a3a'); grad.addColorStop(1, '#0a0a1a');
            ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width,canvas.height);
            
            // Title
            ctx.shadowColor = 'rgba(255,215,0,0.3)';
            ctx.shadowBlur = 20;
            ctx.fillStyle = '#FFD700';
            ctx.font = 'bold 40px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('🔥 FREE FIRE DUO 🔥', canvas.width/2, 30);
            ctx.shadowBlur = 0;
            
            // Divider
            ctx.strokeStyle = '#2a1a4a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(100, 100); ctx.lineTo(980, 100); ctx.stroke();
            
            // === Player 1 ===
            const cardY = 140;
            ctx.shadowColor = 'rgba(155,89,182,0.2)';
            ctx.shadowBlur = 30;
            ctx.fillStyle = '#1a1a3a';
            ctx.roundRect(60, cardY, 960, 340, 16);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#2a4a6a'; ctx.lineWidth = 2;
            ctx.roundRect(60, cardY, 960, 340, 16);
            ctx.stroke();
            
            // Avatar
            ctx.fillStyle = '#2a3a5a';
            ctx.beginPath(); ctx.arc(160, cardY + 80, 60, 0, Math.PI*2);
            ctx.fill();
            ctx.fillStyle = '#4a6a8a';
            ctx.font = '50px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('👤', 160, cardY + 80);
            
            // Nama
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(name1.toUpperCase(), 240, cardY + 30);
            ctx.fillStyle = '#6a8aaa';
            ctx.font = '18px sans-serif';
            ctx.fillText('Level 85 • Rank: Heroic', 240, cardY + 75);
            ctx.fillStyle = '#4ade80';
            ctx.fillText('🟢 Online', 240, cardY + 110);
            
            // === Player 2 ===
            const cardY2 = cardY + 380;
            ctx.shadowColor = 'rgba(155,89,182,0.2)';
            ctx.shadowBlur = 30;
            ctx.fillStyle = '#1a1a3a';
            ctx.roundRect(60, cardY2, 960, 340, 16);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#2a4a6a'; ctx.lineWidth = 2;
            ctx.roundRect(60, cardY2, 960, 340, 16);
            ctx.stroke();
            
            // Avatar
            ctx.fillStyle = '#2a3a5a';
            ctx.beginPath(); ctx.arc(160, cardY2 + 80, 60, 0, Math.PI*2);
            ctx.fill();
            ctx.fillStyle = '#4a6a8a';
            ctx.font = '50px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('👤', 160, cardY2 + 80);
            
            // Nama
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(name2.toUpperCase(), 240, cardY2 + 30);
            ctx.fillStyle = '#6a8aaa';
            ctx.font = '18px sans-serif';
            ctx.fillText('Level 82 • Rank: Grandmaster', 240, cardY2 + 75);
            ctx.fillStyle = '#4ade80';
            ctx.fillText('🟢 Online', 240, cardY2 + 110);
            
            // Footer
            ctx.fillStyle = '#2a1a4a';
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText('Powered by ALL DOBLENG TOOLS', canvas.width/2, canvas.height - 30);
            
            const dataUrl = canvas.toDataURL('image/png');
            document.getElementById('ffduoResultImg').src = dataUrl;
            document.getElementById('ffduoPreview').classList.add('show');
            document.getElementById('ffduoDownloadBtn').onclick = function() {
                const link = document.createElement('a');
                link.download = 'fake_ff_duo.png';
                link.href = dataUrl;
                link.click();
                playClick();
            };
            showToast('✅ Fake FF Duo berhasil!', 'success');
        } catch(err) {
            showToast('❌ Error: ' + err.message, 'error');
        }
        this.disabled = false; this.classList.remove('loading');
    });

    // ===== ROUND RECT POLYFILL =====
    if (!CanvasRenderingContext2D.prototype.roundRect) {
        CanvasRenderingContext2D.prototype.roundRect = function(x,y,w,h,r) {
            if (r > w/2) r = w/2; if (r > h/2) r = h/2;
            this.moveTo(x+r,y); this.lineTo(x+w-r,y); this.quadraticCurveTo(x+w,y,x+w,y+r);
            this.lineTo(x+w,y+h-r); this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
            this.lineTo(x+r,y+h); this.quadraticCurveTo(x,y+h,x,y+h-r);
            this.lineTo(x,y+r); this.quadraticCurveTo(x,y,x+r,y);
            return this;
        };
    }

    // ===== LOADING =====
    let progress = 0;
    const pf = document.getElementById('progressFill');
    const loadInt = setInterval(() => {
        progress += Math.random() * 12 + 6;
        if (progress > 100) progress = 100;
        pf.style.width = progress + '%';
        if (progress >= 100) {
            clearInterval(loadInt);
            setTimeout(() => {
                document.getElementById('loading').classList.add('hide');
                document.getElementById('app').classList.add('show');
                playClick();
            }, 400);
        }
    }, 180);

    // ===== SOUND TOGGLE =====
    const soundBtn = document.createElement('div');
    soundBtn.className = 'sound-toggle';
    soundBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    soundBtn.title = 'Toggle Sound';
    soundBtn.onclick = function() {
        soundEnabled = !soundEnabled;
        this.innerHTML = soundEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
        playClick();
        showToast(soundEnabled ? '🔊 Suara ON' : '🔇 Suara OFF', '');
    };
    document.body.appendChild(soundBtn);

    // ===== MENU =====
    document.getElementById('menuBtn').addEventListener('click', function() {
        playClick();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    console.log('🔐 ALL DOBLENG TOOLS - FAISDOBLENG');
    console.log('📱 ALL FITUR REALISTIS!');

})();
