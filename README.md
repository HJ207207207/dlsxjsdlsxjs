# 🏛️ 경기도의회 청년행정인턴 점수 입력 시스템

[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-blue?style=flat-square)](https://your-username.github.io/gyeonggi-intern-score/)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

경기도의회 청년행정인턴 서류전형 심사표를 자동으로 인식하여 엑셀 파일로 저장하는 웹 애플리케이션입니다.

## 📖 프로젝트 소개

경기도의회 청년행정인턴 점수 입력 시스템은 OCR(광학 문자 인식) 기술을 활용하여 서류전형 심사표의 점수 데이터를 자동으로 추출하고, 편집 가능한 테이블 형태로 제공한 후 엑셀 파일로 다운로드할 수 있는 웹 기반 도구입니다.

### 🌐 데모
**[라이브 데모 보기](https://your-username.github.io/gyeonggi-intern-score/)**

> 위 링크를 실제 GitHub Pages URL로 교체해 주세요.

## ✨ 주요 기능

### 🖼️ 이미지 처리
- **드래그 앤 드롭** 업로드 지원
- **JPG, PNG** 형식 지원
- 실시간 **이미지 미리보기**

### 🔍 OCR 엔진 선택
- **Tesseract.js** (무료): 기본 정확도의 OCR 엔진
- **OpenAI GPT-4 Vision** (유료): 높은 정확도의 AI 기반 OCR
- 한글 성명 및 숫자 인식 최적화

### 📊 평가 항목 관리
- **가**: 지원동기/포부 (30점)
- **나**: 문장기술능력/논리성 (30점)
- **다**: 조직이해도 및 성실성/발전가능성 (40점)
- **총점**: 100점 만점 자동 계산
- **평균**: 자동 계산

### 📄 데이터 관리
- 19개 응시자 동시 처리
- 실시간 점수 편집
- 합격/결격 상태 관리
- 행 추가/삭제 기능

### 💾 엑셀 출력
- **XLSX 형식** 다운로드
- 경기도의회 서류전형 심사표 양식
- 날짜별 파일명 자동 생성

## 🚀 빠른 시작

### 온라인 사용
1. [데모 사이트](https://your-username.github.io/gyeonggi-intern-score/)에 접속
2. OCR 엔진 선택 (Tesseract 또는 OpenAI)
3. 서류전형 심사표 이미지 업로드
4. 자동 인식된 데이터 확인 및 편집
5. 엑셀 파일 다운로드

### OpenAI API 사용 방법

#### 방법 1: 브라우저에서 직접 입력 (권장) 🔒
1. [OpenAI Platform](https://platform.openai.com/api-keys)에서 API 키 발급
2. 사이트에서 "OpenAI GPT-4 Vision" 선택
3. API 키 입력 (sk-로 시작)
4. 키는 브라우저에 안전하게 저장되어 다음 방문시 자동 입력됨

#### 방법 2: URL 파라미터로 전달
```
https://your-site.github.io/gyeonggi-intern-score/?apikey=sk-your-key
```
⚠️ 주의: URL에 키가 노출되므로 개인 사용시에만 권장

#### 방법 3: 기본 키 설정 (팀 사용시)
1. 팀 전용 API 키 발급
2. script.js에서 `defaultApiKey` 변수 설정
3. ⚠️ Public 저장소에는 사용 금지

### 로컬 환경 설정
```bash
# 저장소 복제
git clone https://github.com/your-username/gyeonggi-intern-score.git

# 디렉토리 이동
cd gyeonggi-intern-score

# 브라우저에서 실행
# index.html 파일을 브라우저로 열기
```

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **OCR**: 
  - Tesseract.js v4.0.3
  - OpenAI GPT-4 Vision API
- **엑셀 처리**: SheetJS (xlsx)
- **배포**: GitHub Pages

## 📸 스크린샷

### 메인 화면
- OCR 엔진 선택
- 이미지 업로드 영역
- 평가항목 설명

### 점수 입력 화면
- 19명 응시자 동시 표시
- 실시간 편집 가능
- 총점/평균 자동 계산

## 📋 사용 예시

1. **서류전형 심사표 촬영**
   - 표 전체가 보이도록 정면 촬영
   - 선명한 이미지 사용 권장

2. **자동 인식**
   - 응시번호, 성명 자동 추출
   - 각 평가항목 점수 인식

3. **수동 보정**
   - 인식 오류 직접 수정
   - 누락된 정보 추가 입력

4. **엑셀 저장**
   - 심사집계표_YYYY-MM-DD.xlsx 형식으로 저장

## 🤝 기여하기

프로젝트 개선에 기여를 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이센스

이 프로젝트는 MIT 라이센스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 📞 문의

문제가 발생하거나 제안사항이 있으시면 [Issues](https://github.com/your-username/gyeonggi-intern-score/issues)에 등록해 주세요.

---

**경기도의회 청년행정인턴 서류전형 평가를 더욱 효율적으로!** 🚀