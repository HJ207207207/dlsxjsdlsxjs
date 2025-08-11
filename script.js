// 전역 변수
let uploadedImage = null;
let scoreData = [];

// 초기 데이터 설정
const initialData = [
    { no: 1, id: '00003', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '합격' },
    { no: 2, id: '00004', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '결격' },
    { no: 3, id: '00005', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 4, id: '00006', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 5, id: '00008', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 6, id: '00009', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 7, id: '00010', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 8, id: '00011', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 9, id: '00013', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 10, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 11, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 12, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 13, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 14, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 15, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 16, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 17, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 18, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' },
    { no: 19, id: '', name: '', ga: 0, na: 0, da: 0, total: 0, avg: 0.0, note: '' }
];

// 기본 API 키 (선택사항 - 팀 사용시에만, Public 저장소에는 사용 금지!)
// const defaultApiKey = 'sk-your-team-api-key'; // 실제 사용시 주석 해제

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    scoreData = JSON.parse(JSON.stringify(initialData));
    
    // URL 파라미터에서 API 키 확인
    const urlParams = new URLSearchParams(window.location.search);
    const urlApiKey = urlParams.get('apikey');
    
    // API 키 우선순위: URL 파라미터 > LocalStorage > 기본값
    let apiKey = urlApiKey || localStorage.getItem('openai_api_key');
    
    // 기본 API 키가 설정되어 있다면 사용 (팀 전용)
    if (!apiKey && typeof defaultApiKey !== 'undefined') {
        apiKey = defaultApiKey;
    }
    
    if (apiKey) {
        document.getElementById('apiKey').value = apiKey;
        // URL 파라미터로 받은 키도 저장
        if (urlApiKey) {
            localStorage.setItem('openai_api_key', urlApiKey);
        }
    }
    
    // OCR 엔진 선택 이벤트
    document.querySelectorAll('input[name="ocrEngine"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const apiKeySection = document.getElementById('apiKeySection');
            if (this.value === 'openai') {
                apiKeySection.style.display = 'block';
            } else {
                apiKeySection.style.display = 'none';
            }
        });
    });
    
    // API 키 저장
    document.getElementById('apiKey').addEventListener('change', function() {
        localStorage.setItem('openai_api_key', this.value);
    });
});

// API 키 표시/숨김 토글
function toggleApiKeyVisibility() {
    const apiKeyInput = document.getElementById('apiKey');
    const button = event.target;
    if (apiKeyInput.type === 'password') {
        apiKeyInput.type = 'text';
        button.textContent = '🙈';
    } else {
        apiKeyInput.type = 'password';
        button.textContent = '👁️';
    }
}

// 이벤트 리스너 설정
function setupEventListeners() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    
    // 클릭 이벤트
    uploadArea.addEventListener('click', () => fileInput.click());
    
    // 파일 선택 이벤트
    fileInput.addEventListener('change', handleFileSelect);
    
    // 드래그 앤 드롭 이벤트
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });
}

// 파일 선택 처리
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

// 파일 처리
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('이미지 파일만 업로드 가능합니다.');
        return;
    }
    
    uploadedImage = file;
    displayImage(file);
    processOCR(file);
}

// 이미지 표시
function displayImage(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const preview = document.getElementById('preview');
        preview.src = e.target.result;
        
        document.getElementById('previewSection').style.display = 'block';
        document.querySelector('.upload-section').style.display = 'none';
    };
    reader.readAsDataURL(file);
}

// OCR 처리
async function processOCR(file) {
    const selectedEngine = document.querySelector('input[name="ocrEngine"]:checked').value;
    
    if (selectedEngine === 'openai') {
        await processOpenAIOCR(file);
    } else {
        await processTesseractOCR(file);
    }
}

// OpenAI GPT-4 Vision을 사용한 OCR 처리
async function processOpenAIOCR(file) {
    const statusSection = document.getElementById('statusSection');
    const statusText = document.getElementById('statusText');
    const apiKey = document.getElementById('apiKey').value;
    
    if (!apiKey) {
        alert('OpenAI API 키를 입력해주세요.');
        return;
    }
    
    statusSection.style.display = 'block';
    statusText.textContent = 'OpenAI GPT-4o로 이미지를 분석중입니다...';
    
    try {
        // 이미지를 base64로 변환
        const base64Image = await fileToBase64(file);
        
        // OpenAI API 호출
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'gpt-4o',
                messages: [
                    {
                        role: 'user',
                        content: [
                            {
                                type: 'text',
                                text: `지금부터 '서류전형 심사표' 이미지를 분석합니다.
이미지에서 다음 항목을 추출해 JSON 형태로 정리해주세요.

## 항목:  
1. 응시번호  
2. 이름  
3. 지원동기/포부(30)  
4. 문장기술능력/논리성(30)  
5. 조직이해도 및 성실성/발전가능성(40)  
6. 합계(100) = (3)+(4)+(5)  

## 조건:  
- 각 점수는 10점 단위임 (0, 10, 20, 30, 40)
- 점수가 없는 칸은 0으로 표시
- 원본 이미지에 있는 값만 사용하며, 새로운 데이터는 추가하지 않음
- 응시번호는 00003 형식의 5자리
- 이름은 한글로 정확히 인식

## JSON 형식:
{
    "scores": [
        {"no": 1, "id": "00003", "name": "조인영", "ga": 10, "na": 20, "da": 30},
        {"no": 2, "id": "00004", "name": "윤서연", "ga": 20, "na": 10, "da": 30},
        ...
    ]
}

표에 있는 모든 행을 빠짐없이 정확히 추출하세요.`
                            },
                            {
                                type: 'image_url',
                                image_url: {
                                    url: `data:image/jpeg;base64,${base64Image}`
                                }
                            }
                        ]
                    }
                ],
                max_tokens: 4096,
                temperature: 0,
                top_p: 0.1,
                frequency_penalty: 0,
                presence_penalty: 0
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            console.error('API 응답 오류:', errorData);
            throw new Error(`${response.status}: ${errorData.error?.message || '알 수 없는 오류'}`);
        }
        
        const data = await response.json();
        const content = data.choices[0].message.content;
        
        // JSON 파싱 시도
        try {
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const parsedData = JSON.parse(jsonMatch[0]);
                applyOpenAIResults(parsedData.scores);
            }
        } catch (e) {
            console.error('JSON 파싱 실패:', e);
            // 텍스트로 파싱 시도
            parseOCRResult(content);
        }
        
        statusSection.style.display = 'none';
        displayResults();
        
    } catch (error) {
        console.error('OpenAI OCR 처리 오류:', error);
        
        // 더 상세한 에러 메시지
        let errorMessage = 'OpenAI API 호출 실패: ';
        if (error.message.includes('401')) {
            errorMessage += 'API 키가 유효하지 않습니다.';
        } else if (error.message.includes('429')) {
            errorMessage += '요청 한도 초과. 잠시 후 다시 시도하세요.';
        } else if (error.message.includes('404')) {
            errorMessage += '모델을 찾을 수 없습니다.';
        } else {
            errorMessage += error.message;
        }
        
        statusText.textContent = errorMessage;
        alert(errorMessage);
        
        setTimeout(() => {
            statusSection.style.display = 'none';
            displayResults();
        }, 3000);
    }
}

// Tesseract OCR 처리
async function processTesseractOCR(file) {
    const statusSection = document.getElementById('statusSection');
    const statusText = document.getElementById('statusText');
    
    statusSection.style.display = 'block';
    statusText.textContent = '이미지를 분석중입니다...';
    
    try {
        const result = await Tesseract.recognize(
            file,
            'kor+eng',
            {
                logger: m => {
                    if (m.status === 'recognizing text') {
                        const progress = Math.round(m.progress * 100);
                        statusText.textContent = `텍스트 인식중... ${progress}%`;
                    }
                }
            }
        );
        
        parseOCRResult(result.data.text);
        
        statusSection.style.display = 'none';
        displayResults();
        
    } catch (error) {
        console.error('OCR 처리 오류:', error);
        statusText.textContent = '이미지 인식에 실패했습니다. 수동으로 입력해주세요.';
        setTimeout(() => {
            statusSection.style.display = 'none';
            displayResults();
        }, 2000);
    }
}

// 파일을 Base64로 변환
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const base64 = reader.result.split(',')[1];
            resolve(base64);
        };
        reader.onerror = error => reject(error);
    });
}

// OpenAI 결과 적용
function applyOpenAIResults(scores) {
    if (!scores || !Array.isArray(scores)) return;
    
    // 기존 데이터 초기화하고 새로운 데이터로 교체
    scoreData = [];
    
    scores.forEach((score, index) => {
        const no = score.no || (index + 1);
        // 점수를 10의 배수로 반올림하는 함수
        const roundTo10 = (num) => Math.round(num / 10) * 10;
        
        const newRow = {
            no: no,
            id: score.id || '',
            name: score.name || '',
            ga: roundTo10(parseInt(score.ga) || 0),
            na: roundTo10(parseInt(score.na) || 0),
            da: roundTo10(parseInt(score.da) || 0),
            total: 0,
            avg: 0.0,
            note: score.note || ''
        };
        
        // 점수 범위 제한 (가/나: 최대 30, 다: 최대 40)
        newRow.ga = Math.min(30, Math.max(0, newRow.ga));
        newRow.na = Math.min(30, Math.max(0, newRow.na));
        newRow.da = Math.min(40, Math.max(0, newRow.da));
        
        // 이름이 없으면 빈 문자열 유지 (하드코딩 제거)
        
        // 총점과 평균 계산
        newRow.total = newRow.ga + newRow.na + newRow.da;
        newRow.avg = (newRow.total / 3).toFixed(1);
        
        scoreData.push(newRow);
    });
    
    // 최소 19개 행 보장 (더 많은 데이터가 있으면 그대로 유지)
    const minRows = 19;
    while (scoreData.length < minRows) {
        scoreData.push({
            no: scoreData.length + 1,
            id: '',
            name: '',
            ga: 0,
            na: 0,
            da: 0,
            total: 0,
            avg: 0.0,
            note: ''
        });
    }
    
    console.log('Applied OCR results:', scoreData);
}

// OCR 결과 파싱
function parseOCRResult(text) {
    // 텍스트에서 숫자 추출
    const numbers = text.match(/\d+/g) || [];
    
    // 점수 데이터에 임의로 할당 (실제로는 더 정교한 파싱 필요)
    scoreData.forEach((row, index) => {
        if (numbers.length > index * 3) {
            // 가, 나, 다 점수를 임의로 할당
            row.ga = parseInt(numbers[index * 3] || 0);
            row.na = parseInt(numbers[index * 3 + 1] || 0);
            row.da = parseInt(numbers[index * 3 + 2] || 0);
            
            // 총점과 평균 계산
            row.total = row.ga + row.na + row.da;
            row.avg = (row.total / 3).toFixed(1);
        }
    });
}

// 결과 표시
function displayResults() {
    const resultSection = document.getElementById('resultSection');
    const tbody = document.querySelector('#scoreTable tbody');
    
    tbody.innerHTML = '';
    
    scoreData.forEach((row, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.no}</td>
            <td><input type="text" value="${row.id}" onchange="updateData(${index}, 'id', this.value)"></td>
            <td><input type="text" value="${row.name}" placeholder="이름 입력" onchange="updateData(${index}, 'name', this.value)"></td>
            <td><input type="number" value="${row.ga}" step="10" min="0" max="30" onchange="updateScore(${index}, 'ga', this.value)"></td>
            <td><input type="number" value="${row.na}" step="10" min="0" max="30" onchange="updateScore(${index}, 'na', this.value)"></td>
            <td><input type="number" value="${row.da}" step="10" min="0" max="40" onchange="updateScore(${index}, 'da', this.value)"></td>
            <td class="total">${row.total}</td>
            <td class="avg">${row.avg}</td>
            <td>
                <select onchange="updateData(${index}, 'note', this.value)">
                    <option value="" ${row.note === '' ? 'selected' : ''}></option>
                    <option value="합격" ${row.note === '합격' ? 'selected' : ''}>합격</option>
                    <option value="결격" ${row.note === '결격' ? 'selected' : ''}>결격</option>
                </select>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
    resultSection.style.display = 'block';
}

// 점수 업데이트
function updateScore(index, field, value) {
    let score = parseInt(value) || 0;
    
    // 10점 단위로 반올림
    score = Math.round(score / 10) * 10;
    
    // 점수 범위 제한
    if (field === 'ga' || field === 'na') {
        score = Math.min(30, Math.max(0, score));
    } else if (field === 'da') {
        score = Math.min(40, Math.max(0, score));
    }
    
    scoreData[index][field] = score;
    
    // 총점과 평균 재계산
    const row = scoreData[index];
    row.total = row.ga + row.na + row.da;
    row.avg = (row.total / 3).toFixed(1);
    
    // 화면 업데이트
    displayResults();
}

// 데이터 업데이트
function updateData(index, field, value) {
    scoreData[index][field] = value;
}

// 행 추가
function addRow() {
    const newNo = scoreData.length + 1;
    scoreData.push({
        no: newNo,
        id: '',
        name: '',
        ga: 0,
        na: 0,
        da: 0,
        total: 0,
        avg: 0.0,
        note: ''
    });
    displayResults();
}

// 업로드 초기화
function resetUpload() {
    document.getElementById('fileInput').value = '';
    document.getElementById('previewSection').style.display = 'none';
    document.getElementById('resultSection').style.display = 'none';
    document.querySelector('.upload-section').style.display = 'block';
    uploadedImage = null;
}

// 엑셀 다운로드
function downloadExcel() {
    // 워크북 생성
    const wb = XLSX.utils.book_new();
    
    // 데이터 준비
    const wsData = [
        ['서류전형 심사 집계표'],
        [],
        ['평가항목: 가-지원동기/포부(30점), 나-문장기술능력/논리성(30점), 다-조직이해도 및 성실성/발전가능성(40점)'],
        [],
        ['심사위원별 점수(100점 만점)'],
        ['연번', '응시번호', '성명', '가(30)', '나(30)', '다(40)', '총점(100)', '평균', '비고']
    ];
    
    // 데이터 추가
    scoreData.forEach(row => {
        wsData.push([
            row.no,
            row.id,
            row.name,
            row.ga,
            row.na,
            row.da,
            row.total,
            parseFloat(row.avg),
            row.note
        ]);
    });
    
    // 워크시트 생성
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    
    // 열 너비 설정
    ws['!cols'] = [
        { wch: 8 },  // 연번
        { wch: 12 }, // 응시번호
        { wch: 12 }, // 성명
        { wch: 10 }, // 가
        { wch: 10 }, // 나
        { wch: 10 }, // 다
        { wch: 10 }, // 총점
        { wch: 10 }, // 평균
        { wch: 10 }  // 비고
    ];
    
    // 셀 병합 (제목)
    ws['!merges'] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 8 } }, // 제목 행
        { s: { r: 2, c: 0 }, e: { r: 2, c: 8 } }, // 평가항목 설명
        { s: { r: 4, c: 3 }, e: { r: 4, c: 5 } }  // "심사위원별 점수" 부분
    ];
    
    // 워크북에 워크시트 추가
    XLSX.utils.book_append_sheet(wb, ws, '심사집계표');
    
    // 파일 다운로드
    const fileName = `경기도의회_청년행정인턴_심사집계표_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, fileName);
    
    alert('엑셀 파일이 다운로드되었습니다.');
}