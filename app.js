// Seminar input sayını dəyişdikdə
document.getElementById('seminarCount').addEventListener('input', function() {
    const count = parseInt(this.value) || 0;
    const container = document.getElementById('seminarInputs');
    container.innerHTML = '';
    
    if (count > 0) {
        const wrapper = document.createElement('div');
        wrapper.className = 'space-y-3 dynamic-input';
        
        for (let i = 1; i <= count; i++) {
            const div = document.createElement('div');
            div.innerHTML = `
                <label class="block text-sm font-medium text-gray-600 mb-1">
                    <i class="fas fa-edit text-blue-400 mr-1"></i>
                    Seminar ${i}:
                </label>
                <input type="number" 
                       id="seminar${i}" 
                       min="0" 
                       max="10" 
                       step="0.1"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                       placeholder="0-10 arası">
            `;
            wrapper.appendChild(div);
        }
        
        container.appendChild(wrapper);
    }
});

// Kollekvium input sayını dəyişdikdə
document.getElementById('kollekviumCount').addEventListener('input', function() {
    const count = parseInt(this.value) || 0;
    const container = document.getElementById('kollekviumInputs');
    container.innerHTML = '';
    
    if (count > 0) {
        const wrapper = document.createElement('div');
        wrapper.className = 'space-y-3 dynamic-input';
        
        for (let i = 1; i <= count; i++) {
            const div = document.createElement('div');
            div.innerHTML = `
                <label class="block text-sm font-medium text-gray-600 mb-1">
                    <i class="fas fa-edit text-green-400 mr-1"></i>
                    Kollekvium ${i}:
                </label>
                <input type="number" 
                       id="kollekvium${i}" 
                       min="0" 
                       max="10" 
                       step="0.1"
                       class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                       placeholder="0-10 arası">
            `;
            wrapper.appendChild(div);
        }
        
        container.appendChild(wrapper);
    }
});

// Davamiyyət balı hesablama
function davamiyyetHesabla(saat, qayib) {
    const rules = {
        30: { 10: [0], 9: [1, 2], 8: [3], kesr: 4 },
        45: { 10: [1], 9: [2, 3], 8: [4, 5], kesr: 6 },
        60: { 10: [1], 9: [2, 3, 4], 8: [5, 6, 7], kesr: 8 },
        75: { 10: [1], 9: [2, 3, 4, 5], 8: [6, 7, 8, 9], kesr: 10 },
        90: { 10: [1, 2], 9: [3, 4, 5, 6], 8: [7, 8, 9, 10, 11], kesr: 12 },
        105: { 10: [1, 2], 9: [3, 4, 5, 6, 7], 8: [8, 9, 10, 11, 12, 13], kesr: 14 }
    };
    
    const rule = rules[saat];
    if (!rule) return null;
    
    if (qayib >= rule.kesr) {
        return 'KƏSR';
    }
    
    for (let [bal, qayiblar] of Object.entries(rule)) {
        if (bal === 'kesr') continue;
        if (qayiblar.includes(qayib)) {
            return parseFloat(bal);
        }
    }
    
    return 0;
}

// Əsas hesablama funksiyası
function hesabla() {
    try {
        // Seminar ballarını topla
        const seminarCount = parseInt(document.getElementById('seminarCount').value) || 0;
        let seminarTotal = 0;
        let seminarValid = 0;
        
        for (let i = 1; i <= seminarCount; i++) {
            const value = parseFloat(document.getElementById(`seminar${i}`).value);
            if (!isNaN(value) && value >= 0 && value <= 10) {
                seminarTotal += value;
                seminarValid++;
            }
        }
        
        const seminarOrta = seminarValid > 0 ? seminarTotal / seminarValid : 0;
        
        // Kollekvium ballarını topla
        const kollekviumCount = parseInt(document.getElementById('kollekviumCount').value) || 0;
        let kollekviumTotal = 0;
        let kollekviumValid = 0;
        
        for (let i = 1; i <= kollekviumCount; i++) {
            const value = parseFloat(document.getElementById(`kollekvium${i}`).value);
            if (!isNaN(value) && value >= 0 && value <= 10) {
                kollekviumTotal += value;
                kollekviumValid++;
            }
        }
        
        const kollekviumOrta = kollekviumValid > 0 ? kollekviumTotal / kollekviumValid : 0;
        
        // Sərbəst iş balı
        const serbestBal = parseFloat(document.getElementById('serbest').value) || 0;
        if (serbestBal < 0 || serbestBal > 10) {
            alert('Sərbəst iş balı 0-10 arasında olmalıdır!');
            return;
        }
        
        // Davamiyyət hesablama
        const dersSaati = parseInt(document.getElementById('dersSaati').value);
        const qayibSayi = parseInt(document.getElementById('qayibSayi').value);
        
        if (!dersSaati || isNaN(qayibSayi)) {
            alert('Dərs saatı və qayıb sayını daxil edin!');
            return;
        }
        
        const davamiyyetBal = davamiyyetHesabla(dersSaati, qayibSayi);
        
        if (davamiyyetBal === null) {
            alert('Dərs saatı düzgün seçilməyib!');
            return;
        }
        
        if (davamiyyetBal === 'KƏSR') {
            document.getElementById('result').classList.remove('hidden');
            document.getElementById('resultContent').innerHTML = `
                <div class="text-red-600 font-bold text-xl">
                    <i class="fas fa-exclamation-triangle mr-2"></i>
                    KƏSR - Qayıb sayı həddən artıqdır!
                </div>
                <div class="mt-2 text-sm text-gray-600">
                    Qayıb sayı: ${qayibSayi} (${dersSaati} saat üçün maksimum)
                </div>
            `;
            return;
        }
        
        // Düstur: (seminar_orta * 0.4 + kollekvium_orta * 0.6) * 3 + davamiyyət + sərbəst
        const semestrBal = (seminarOrta * 0.4 + kollekviumOrta * 0.6) * 3 + davamiyyetBal + serbestBal;
        
        // Maksimum 50 bal
        const finalBal = Math.min(semestrBal, 50);
        
        // Nəticəni göstər
        document.getElementById('result').classList.remove('hidden');
        document.getElementById('resultContent').innerHTML = `
            <div class="space-y-2">
                <div class="flex justify-between items-center border-b pb-2">
                    <span class="font-semibold">Seminar Orta:</span>
                    <span class="text-blue-600 font-bold">${seminarOrta.toFixed(2)}</span>
                </div>
                <div class="flex justify-between items-center border-b pb-2">
                    <span class="font-semibold">Kollekvium Orta:</span>
                    <span class="text-green-600 font-bold">${kollekviumOrta.toFixed(2)}</span>
                </div>
                <div class="flex justify-between items-center border-b pb-2">
                    <span class="font-semibold">Sərbəst İş:</span>
                    <span class="text-purple-600 font-bold">${serbestBal.toFixed(2)}</span>
                </div>
                <div class="flex justify-between items-center border-b pb-2">
                    <span class="font-semibold">Davamiyyət:</span>
                    <span class="text-orange-600 font-bold">${davamiyyetBal.toFixed(2)}</span>
                </div>
                <div class="flex justify-between items-center pt-2 text-xl">
                    <span class="font-bold">YEKUN SEMESTR BALI:</span>
                    <span class="text-green-700 font-bold">${finalBal.toFixed(2)} / 50</span>
                </div>
                ${semestrBal > 50 ? `
                    <div class="text-xs text-gray-500 italic mt-2">
                        (Hesablanmış: ${semestrBal.toFixed(2)}, Maksimum: 50)
                    </div>
                ` : ''}
            </div>
        `;
        
        // Scroll to result
        document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
    } catch (error) {
        console.error('Hesablama xətası:', error);
        alert('Hesablama zamanı xəta baş verdi. Zəhmət olmasa bütün məlumatları düzgün daxil edin.');
    }
}

// Kəsr pulu hesablama
function kesrHesabla() {
    try {
        const illiqOdenis = parseFloat(document.getElementById('illiqOdenis').value);
        const kreditSayi = parseFloat(document.getElementById('kreditSayi').value);
        
        if (!illiqOdenis || illiqOdenis <= 0) {
            alert('İllik ödənişi düzgün daxil edin!');
            return;
        }
        
        if (!kreditSayi || kreditSayi <= 0) {
            alert('Kredit sayını düzgün daxil edin!');
            return;
        }
        
        // Düstur: (((illik_ödəniş / 60) * kredit_sayı) / 4) + 1
        const kesrMeblegi = (((illiqOdenis / 60) * kreditSayi) / 4) + 1;
        
        document.getElementById('kesrResult').classList.remove('hidden');
        document.getElementById('kesrResultContent').innerHTML = `
            <div class="space-y-3">
                <div class="flex justify-between items-center border-b pb-2">
                    <span class="font-semibold">İllik Ödəniş:</span>
                    <span class="text-blue-600 font-bold">${illiqOdenis.toFixed(2)} AZN</span>
                </div>
                <div class="flex justify-between items-center border-b pb-2">
                    <span class="font-semibold">Kredit Sayı:</span>
                    <span class="text-green-600 font-bold">${kreditSayi}</span>
                </div>
                <div class="flex justify-between items-center pt-2 text-xl bg-red-50 p-3 rounded-lg">
                    <span class="font-bold">KƏSR MƏBLƏĞI:</span>
                    <span class="text-red-700 font-bold">${kesrMeblegi.toFixed(2)} AZN</span>
                </div>
                <div class="text-xs text-gray-600 mt-2 italic">
                    Düstur: (((${illiqOdenis}/60) × ${kreditSayi}) / 4) + 1
                </div>
            </div>
        `;
        
        // Scroll to result
        document.getElementById('kesrResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
    } catch (error) {
        console.error('Kəsr hesablama xətası:', error);
        alert('Hesablama zamanı xəta baş verdi. Zəhmət olmasa məlumatları düzgün daxil edin.');
    }
}

// Enter key support
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        // Check which section is active
        const activeElement = document.activeElement;
        if (activeElement && activeElement.closest('.bg-white')) {
            const section = activeElement.closest('.bg-white');
            if (section.querySelector('#illiqOdenis') || section.querySelector('#kreditSayi')) {
                kesrHesabla();
            } else {
                hesabla();
            }
        }
    }
});
