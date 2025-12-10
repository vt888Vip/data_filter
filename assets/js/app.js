/**
 * Data Filter Tool - Main Application
 * Phiên bản hoàn chỉnh với giao diện hiện đại
 */

class DataFilterApp {
    constructor() {
        this.delimiter = '|';
        this.currentTab = 'filter';
        this.init();
    }

    /**
     * Khởi tạo ứng dụng
     */
    init() {
        this.setupEventListeners();
        this.loadSampleData();
        this.setupTabNavigation();
    }

    /**
     * Thiết lập event listeners
     */
    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // File input
        document.getElementById('fileInput').addEventListener('change', (e) => {
            this.loadFile(e.target.files[0]);
        });

        // Format selection
        document.querySelectorAll('input[name="dataFormat"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.handleFormatChange(e.target.value);
            });
        });

        // Year format selection
        document.querySelectorAll('input[name="yearFormat"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.handleYearFormatChange(e.target.value);
            });
        });

        // Output mode selection
        document.querySelectorAll('input[name="outputMode"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.handleOutputModeChange(e.target.value);
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.filterData();
            }
        });
    }

    /**
     * Xử lý thay đổi format
     */
    handleFormatChange(format) {
        const customSettings = document.getElementById('customFormatSettings');
        
        if (format === 'custom') {
            customSettings.style.display = 'block';
        } else {
            customSettings.style.display = 'none';
        }
        
        // Cập nhật placeholder dựa trên format
        this.updatePlaceholder(format);
    }

    /**
     * Cập nhật placeholder dựa trên format
     */
    updatePlaceholder(format) {
        const textarea = document.getElementById('inputData');
        
        const placeholders = {
            standard: `Dán dữ liệu của bạn vào đây...\n\nVí dụ định dạng chuẩn:\n2025_10_12_13_US_VR20_NON REF_$0.2|0.2|5424181517611823|04|27|571|Maryann Brito|279 Momar Drive|Ramsey|NJ|07446|US|2017889275|mbrito279@optonline.net|null|null`,
            direct: `Dán dữ liệu của bạn vào đây...\n\nVí dụ định dạng trực tiếp:\n5284320242425583|07|27|926|Jasmine Ervins|602 Pine Glen Dr|Albany|GA|31705|US|-|princessjje@hotmail.com|null|null`,
            custom: `Dán dữ liệu của bạn vào đây...\n\nVí dụ định dạng tùy chỉnh:\n[Card ở vị trí 0]|[Month ở vị trí 1]|[Year ở vị trí 2]|[CVV ở vị trí 3]|...`
        };
        
        textarea.placeholder = placeholders[format] || placeholders.standard;
    }

    /**
     * Xử lý thay đổi year format
     */
    handleYearFormatChange(yearFormat) {
        // Có thể thêm logic xử lý nếu cần
        console.log('Year format changed to:', yearFormat);
    }

    /**
     * Lấy year format được chọn
     */
    getSelectedYearFormat() {
        const selectedYearFormat = document.querySelector('input[name="yearFormat"]:checked');
        return selectedYearFormat ? selectedYearFormat.value : 'auto';
    }

    /**
     * Xử lý thay đổi output mode
     */
    handleOutputModeChange(outputMode) {
        console.log('Output mode changed to:', outputMode);
    }

    /**
     * Lấy output mode được chọn
     */
    getSelectedOutputMode() {
        const selectedOutputMode = document.querySelector('input[name="outputMode"]:checked');
        return selectedOutputMode ? selectedOutputMode.value : 'full';
    }

    /**
     * Chuyển đổi năm theo format được chọn
     */
    convertYear(year, format) {
        if (!year || format === 'auto') {
            return year;
        }

        const yearNum = parseInt(year);
        if (isNaN(yearNum)) {
            return year;
        }

        switch (format) {
            case '4to2':
                // 2029 → 29
                if (yearNum >= 2000 && yearNum <= 2099) {
                    return (yearNum - 2000).toString().padStart(2, '0');
                }
                return year;
            
            case '2to4':
                // 29 → 2029
                if (yearNum >= 0 && yearNum <= 99) {
                    return (2000 + yearNum).toString();
                }
                return year;
            
            default:
                return year;
        }
    }

    /**
     * Chuyển đổi tab
     */
    switchTab(tabName) {
        // Ẩn tất cả tab content
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });

        // Ẩn tất cả nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Hiển thị tab được chọn
        document.getElementById(`${tabName}-tab`).classList.add('active');
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        this.currentTab = tabName;
    }

    /**
     * Load dữ liệu mẫu
     */
    loadSampleData() {
        const format = this.getSelectedFormat();
        
        const sampleData = {
            standard: `base|prices|cc|month|year|cvv|name|addr|city|state|zip|country|tel|email|ip|ua
2025_10_12_13_US_VR20_NON REF_$0.2|0.2|5424181517611823|04|27|571|Maryann Brito|279 Momar Drive|Ramsey|NJ|07446|US|2017889275|mbrito279@optonline.net|null|null
2025_10_12_13_US_VR20_NON REF_$0.2|0.2|5424181620408547|06|29|433|Stephen Martin|13748 Woody Creek Drive|Baton Rouge|LA|70810|US|9858041349|sm6465@hotmail.com|null|null
5424181352396365|04|27|437`,
            direct: `5284320242425583|07|2029|926|Jasmine Ervins|602 Pine Glen Dr|Albany|GA|31705|US|-|princessjje@hotmail.com|null|null
5424181517611823|04|27|571|Maryann Brito|279 Momar Drive|Ramsey|NJ|07446|US|2017889275|mbrito279@optonline.net|null|null
4315037533294751|06|2029|880|John Doe|123 Main St|New York|NY|10001|US|5551234567|john@example.com|null|null`,
            custom: `5424181517611823|04|27|571|Maryann Brito|279 Momar Drive|Ramsey|NJ|07446|US|2017889275|mbrito279@optonline.net|null|null
5284320242425583|07|27|926|Jasmine Ervins|602 Pine Glen Dr|Albany|GA|31705|US|-|princessjje@hotmail.com|null|null`
        };
        
        document.getElementById('inputData').value = sampleData[format] || sampleData.standard;
    }

    /**
     * Load file từ máy tính
     */
    loadFile(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('inputData').value = e.target.result;
            this.showNotification('File đã được load thành công!', 'success');
        };
        reader.onerror = () => {
            this.showNotification('Lỗi khi đọc file!', 'error');
        };
        reader.readAsText(file);
    }

    /**
     * Lọc dữ liệu chính
     */
    async filterData() {
        const inputData = document.getElementById('inputData').value.trim();
        
        if (!inputData) {
            this.showNotification('Vui lòng nhập dữ liệu cần lọc!', 'warning');
            return;
        }

        try {
            this.showProgress(true);
            const lines = inputData.split('\n').filter(line => line.trim() !== '');
            
            const result = await this.processDataWithProgress(lines);
            
            this.displayResults(result);
            this.showNotification(`Đã lọc thành công ${result.processedCount} dòng dữ liệu!`, 'success');
            
        } catch (error) {
            this.showNotification('Lỗi khi xử lý dữ liệu: ' + error.message, 'error');
        } finally {
            this.showProgress(false);
        }
    }

    /**
     * Xử lý dữ liệu với progress
     */
    async processDataWithProgress(lines) {
        const results = [];
        const skippedData = [];
        const errorData = [];
        let processedCount = 0;
        let skippedCount = 0;
        let errorCount = 0;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line === '') continue;

            try {
                const result = this.processLineWithDetails(line, i + 1);
                if (result.success) {
                    results.push(result.data);
                    processedCount++;
                } else {
                    skippedData.push({
                        line: line,
                        lineNumber: i + 1,
                        reason: result.reason
                    });
                    skippedCount++;
                }
            } catch (error) {
                errorData.push({
                    line: line,
                    lineNumber: i + 1,
                    error: error.message
                });
                errorCount++;
            }

            // Cập nhật progress
            const progress = Math.round(((i + 1) / lines.length) * 100);
            this.updateProgress(progress, i + 1, lines.length);

            // Thêm delay nhỏ để UI không bị đơ
            if (i % 10 === 0) {
                await new Promise(resolve => setTimeout(resolve, 1));
            }
        }

        return {
            results: results,
            processedCount: processedCount,
            skippedCount: skippedCount,
            errorCount: errorCount,
            totalLines: lines.length,
            skippedData: skippedData,
            errorData: errorData
        };
    }

    /**
     * Xử lý một dòng dữ liệu với chi tiết
     */
    processLineWithDetails(line, lineNumber) {
        const parts = line.split(this.delimiter);
        const format = this.getSelectedFormat();
        
        // Bỏ qua header
        if (lineNumber === 1 && parts.includes('base')) {
            return {
                success: false,
                reason: 'Header line (chứa "base")'
            };
        }
        
        // Bỏ qua các dòng không hợp lệ
        if (parts.length < 4) {
            return {
                success: false,
                reason: `Không đủ phần tử (cần ít nhất 4, có ${parts.length})`
            };
        }
        
        // Xử lý theo định dạng được chọn
        switch (format) {
            case 'standard':
                return this.processStandardFormat(parts, lineNumber);
            case 'direct':
                return this.processDirectFormat(parts, lineNumber);
            case 'custom':
                return this.processCustomFormat(parts, lineNumber);
            default:
                return this.processStandardFormat(parts, lineNumber);
        }
    }

    /**
     * Lấy định dạng được chọn
     */
    getSelectedFormat() {
        const selectedFormat = document.querySelector('input[name="dataFormat"]:checked');
        return selectedFormat ? selectedFormat.value : 'standard';
    }

    /**
     * Format output dựa trên output mode
     */
    formatOutput(cardNumber, month, year, cvv) {
        const outputMode = this.getSelectedOutputMode();
        
        if (outputMode === 'card-only') {
            return cardNumber;
        }
        
        // Chế độ đầy đủ
        const yearFormat = this.getSelectedYearFormat();
        const convertedYear = this.convertYear(year, yearFormat);
        return `${cardNumber}${this.delimiter}${month}${this.delimiter}${convertedYear}${this.delimiter}${cvv}`;
    }

    /**
     * Xử lý định dạng chuẩn (base|prices|cc|month|year|cvv|...)
     */
    processStandardFormat(parts, lineNumber) {
        const outputMode = this.getSelectedOutputMode();
        
        // Kiểm tra dữ liệu đã lọc sẵn (4 phần tử)
        if (parts.length === 4) {
            const cardNumber = parts[0];
            if (this.isValidCardNumber(cardNumber)) {
                if (outputMode === 'card-only') {
                    return {
                        success: true,
                        data: cardNumber
                    };
                }
                return {
                    success: true,
                    data: parts.join(this.delimiter)
                };
            } else {
                return {
                    success: false,
                    reason: `Số thẻ không hợp lệ: ${cardNumber}`
                };
            }
        }
        
        // Xử lý dữ liệu đầy đủ (>= 6 phần tử)
        if (parts.length >= 6) {
            const cardNumber = parts[2];
            const month = parts[3];
            const year = parts[4];
            const cvv = parts[5];
            
            if (!cardNumber || !month || !year || !cvv) {
                return {
                    success: false,
                    reason: `Thiếu dữ liệu bắt buộc (card: ${cardNumber}, month: ${month}, year: ${year}, cvv: ${cvv})`
                };
            }
            
            if (!this.isValidCardNumber(cardNumber)) {
                return {
                    success: false,
                    reason: `Số thẻ không hợp lệ: ${cardNumber}`
                };
            }
            
            return {
                success: true,
                data: this.formatOutput(cardNumber, month, year, cvv)
            };
        }
        
        return {
            success: false,
            reason: `Cấu trúc không được hỗ trợ (${parts.length} phần tử)`
        };
    }

    /**
     * Xử lý định dạng trực tiếp (cc|month|year|cvv|name|...)
     */
    processDirectFormat(parts, lineNumber) {
        if (parts.length < 4) {
            return {
                success: false,
                reason: `Không đủ phần tử (cần ít nhất 4, có ${parts.length})`
            };
        }
        
        const cardNumber = parts[0];
        const month = parts[1];
        const year = parts[2];
        const cvv = parts[3];
        
        if (!cardNumber || !month || !year || !cvv) {
            return {
                success: false,
                reason: `Thiếu dữ liệu bắt buộc (card: ${cardNumber}, month: ${month}, year: ${year}, cvv: ${cvv})`
            };
        }
        
        if (!this.isValidCardNumber(cardNumber)) {
            return {
                success: false,
                reason: `Số thẻ không hợp lệ: ${cardNumber}`
            };
        }
        
        return {
            success: true,
            data: this.formatOutput(cardNumber, month, year, cvv)
        };
    }

    /**
     * Xử lý định dạng tùy chỉnh
     */
    processCustomFormat(parts, lineNumber) {
        const cardPos = parseInt(document.getElementById('cardPosition').value) || 0;
        const monthPos = parseInt(document.getElementById('monthPosition').value) || 1;
        const yearPos = parseInt(document.getElementById('yearPosition').value) || 2;
        const cvvPos = parseInt(document.getElementById('cvvPosition').value) || 3;
        
        if (parts.length <= Math.max(cardPos, monthPos, yearPos, cvvPos)) {
            return {
                success: false,
                reason: `Không đủ phần tử (cần ít nhất ${Math.max(cardPos, monthPos, yearPos, cvvPos) + 1}, có ${parts.length})`
            };
        }
        
        const cardNumber = parts[cardPos];
        const month = parts[monthPos];
        const year = parts[yearPos];
        const cvv = parts[cvvPos];
        
        if (!cardNumber || !month || !year || !cvv) {
            return {
                success: false,
                reason: `Thiếu dữ liệu bắt buộc (card: ${cardNumber}, month: ${month}, year: ${year}, cvv: ${cvv})`
            };
        }
        
        if (!this.isValidCardNumber(cardNumber)) {
            return {
                success: false,
                reason: `Số thẻ không hợp lệ: ${cardNumber}`
            };
        }
        
        return {
            success: true,
            data: this.formatOutput(cardNumber, month, year, cvv)
        };
    }

    /**
     * Xử lý một dòng dữ liệu (backward compatibility)
     */
    processLine(line, lineNumber) {
        const result = this.processLineWithDetails(line, lineNumber);
        return result.success ? result.data : null;
    }

    /**
     * Kiểm tra số thẻ tín dụng hợp lệ
     */
    isValidCardNumber(cardNumber) {
        if (!cardNumber || typeof cardNumber !== 'string') return false;
        
        const cleanNumber = cardNumber.replace(/\D/g, '');
        
        if (cleanNumber.length < 13 || cleanNumber.length > 19) return false;
        
        return /^\d+$/.test(cleanNumber);
    }

    /**
     * Hiển thị kết quả
     */
    displayResults(result) {
        const outputTextarea = document.getElementById('outputData');
        const downloadBtn = document.getElementById('downloadBtn');
        const copyBtn = document.getElementById('copyBtn');
        const statsSection = document.getElementById('statsSection');
        const statsContent = document.getElementById('statsContent');

        if (result.results.length === 0) {
            outputTextarea.value = 'Không có dữ liệu hợp lệ để lọc.';
        } else {
            outputTextarea.value = result.results.join('\n');
        }

        // Hiển thị buttons
        downloadBtn.style.display = 'inline-flex';
        copyBtn.style.display = 'inline-flex';

        // Hiển thị thống kê với click handlers
        statsContent.innerHTML = `
            <div class="stat-item" onclick="showSkippedData()" style="cursor: pointer;" title="Nhấn để xem chi tiết">
                <div class="stat-value">${result.processedCount}</div>
                <div class="stat-label">✅ Đã xử lý</div>
            </div>
            <div class="stat-item" onclick="showSkippedData()" style="cursor: pointer;" title="Nhấn để xem chi tiết">
                <div class="stat-value">${result.skippedCount}</div>
                <div class="stat-label">⏭️ Bỏ qua</div>
            </div>
            <div class="stat-item" onclick="showErrorData()" style="cursor: pointer;" title="Nhấn để xem chi tiết">
                <div class="stat-value">${result.errorCount}</div>
                <div class="stat-label">❌ Lỗi</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${result.totalLines}</div>
                <div class="stat-label">📊 Tổng</div>
            </div>
        `;
        statsSection.style.display = 'block';

        // Lưu dữ liệu để hiển thị chi tiết
        this.currentResult = result;
    }

    /**
     * Hiển thị/ẩn progress
     */
    showProgress(show) {
        const progressSection = document.getElementById('progressSection');
        progressSection.style.display = show ? 'block' : 'none';
    }

    /**
     * Cập nhật progress
     */
    updateProgress(progress, current, total) {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        progressFill.style.width = progress + '%';
        progressText.textContent = `Đang xử lý... ${current}/${total} (${progress}%)`;
    }

    /**
     * Copy kết quả
     */
    copyResult() {
        const outputData = document.getElementById('outputData');
        outputData.select();
        document.execCommand('copy');
        this.showNotification('Đã copy kết quả vào clipboard!', 'success');
    }

    /**
     * Tải xuống kết quả
     */
    downloadResult() {
        const outputData = document.getElementById('outputData').value;
        const blob = new Blob([outputData], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `data-filtered-${new Date().toISOString().slice(0, 10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.showNotification('File đã được tải xuống!', 'success');
    }

    /**
     * Xóa tất cả
     */
    clearAll() {
        document.getElementById('inputData').value = '';
        document.getElementById('outputData').value = '';
        document.getElementById('statsSection').style.display = 'none';
        document.getElementById('downloadBtn').style.display = 'none';
        document.getElementById('copyBtn').style.display = 'none';
        this.showNotification('Đã xóa tất cả dữ liệu!', 'info');
    }

    /**
     * Hiển thị thông báo
     */
    showNotification(message, type = 'info') {
        // Tạo notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(type)}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        // Thêm styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;

        // Thêm vào DOM
        document.body.appendChild(notification);

        // Tự động xóa sau 5 giây
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    /**
     * Lấy icon cho notification
     */
    getNotificationIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || 'ℹ️';
    }

    /**
     * Hiển thị chi tiết dữ liệu bị bỏ qua
     */
    showSkippedDataDetails() {
        if (!this.currentResult || !this.currentResult.skippedData) {
            this.showNotification('Không có dữ liệu bị bỏ qua!', 'info');
            return;
        }

        const skippedData = this.currentResult.skippedData;
        let details = `📋 CHI TIẾT DỮ LIỆU BỊ BỎ QUA (${skippedData.length} dòng):\n\n`;

        skippedData.forEach((item, index) => {
            details += `${index + 1}. Dòng ${item.lineNumber}:\n`;
            details += `   📄 Dữ liệu: ${item.line.substring(0, 100)}${item.line.length > 100 ? '...' : ''}\n`;
            details += `   ❌ Lý do: ${item.reason}\n\n`;
        });

        // Hiển thị trong modal hoặc alert
        this.showDetailedModal('Dữ liệu bị bỏ qua', details);
    }

    /**
     * Hiển thị chi tiết dữ liệu lỗi
     */
    showErrorDataDetails() {
        if (!this.currentResult || !this.currentResult.errorData) {
            this.showNotification('Không có dữ liệu lỗi!', 'info');
            return;
        }

        const errorData = this.currentResult.errorData;
        let details = `❌ CHI TIẾT DỮ LIỆU LỖI (${errorData.length} dòng):\n\n`;

        errorData.forEach((item, index) => {
            details += `${index + 1}. Dòng ${item.lineNumber}:\n`;
            details += `   📄 Dữ liệu: ${item.line.substring(0, 100)}${item.line.length > 100 ? '...' : ''}\n`;
            details += `   ❌ Lỗi: ${item.error}\n\n`;
        });

        // Hiển thị trong modal hoặc alert
        this.showDetailedModal('Dữ liệu lỗi', details);
    }

    /**
     * Hiển thị modal chi tiết
     */
    showDetailedModal(title, content) {
        // Tạo modal element
        const modal = document.createElement('div');
        modal.className = 'detailed-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close" onclick="this.closest('.detailed-modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <pre>${content}</pre>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="this.closest('.detailed-modal').remove()">Đóng</button>
                </div>
            </div>
        `;

        // Thêm styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        // Thêm vào DOM
        document.body.appendChild(modal);

        // Tự động xóa khi click outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    /**
     * Thiết lập tab navigation
     */
    setupTabNavigation() {
        // Mặc định hiển thị tab filter
        this.switchTab('filter');
    }
}

// Khởi tạo ứng dụng khi DOM đã load
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DataFilterApp();
});

// Global functions để gọi từ HTML
function filterData() {
    window.app.filterData();
}

function clearAll() {
    window.app.clearAll();
}

function loadSampleData() {
    window.app.loadSampleData();
}

function loadFile() {
    document.getElementById('fileInput').click();
}

function copyResult() {
    window.app.copyResult();
}

function downloadResult() {
    window.app.downloadResult();
}

function showSkippedData() {
    window.app.showSkippedDataDetails();
}

function showErrorData() {
    window.app.showErrorDataDetails();
}

// Thêm CSS cho notifications
const notificationStyles = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        padding: 1rem;
        gap: 0.5rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: #666;
        margin-left: auto;
    }
    
    .notification-close:hover {
        color: #333;
    }
    
    .notification-success {
        border-left: 4px solid #28a745;
    }
    
    .notification-error {
        border-left: 4px solid #dc3545;
    }
    
    .notification-warning {
        border-left: 4px solid #ffc107;
    }
    
    .notification-info {
        border-left: 4px solid #17a2b8;
    }
`;

// Thêm styles vào head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
