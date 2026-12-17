# 강릉 겨울 여행 · 2026

`index.html`을 브라우저에서 열면 일정을 볼 수 있습니다. 일정과 비용은 `script.js`의 `days`에서, 준비물은 같은 파일의 `packing`에서 수정합니다. 금액이 없는 일정은 비용 합계에서 제외되고, 체크 상태는 사용 중인 브라우저에 저장됩니다.

GitHub Pages에서 배포 소스로 **Deploy from a branch → main → /(root)**를 선택합니다. 배포가 끝나면 Pages 설정에 표시된 HTTPS 주소를 공유합니다.

## 사진 변경

1. 공개 권한이 있는 사진을 로컬 `images-source/`에 장소명으로 저장합니다. 여러 장은 `안목해변 (2).jpg`, `안목해변_03.png`처럼 번호를 붙입니다. JPG, JPEG, JFIF, PNG, WebP를 지원합니다.
2. Python(Pillow와 WebP 지원 필요)과 Node.js가 있는 개발 환경에서 `python build-photos.py`를 실행합니다. 생성 결과에서 누락·미매칭·손상 항목을 확인합니다. 이름이 다른 원본은 스크립트의 `ALIASES`에 등록할 수 있습니다.
3. `photos.js`와 `images/`의 생성된 WebP 변경을 커밋합니다. 원본 폴더는 Git에서 제외하며 스크립트는 원본을 보존합니다. 사이트는 정적 HTML, CSS, JavaScript로 동작합니다.
