# 이게 왜 연애가 됨?

선택지에 따라 결말이 갈리는 연애 시뮬레이션 게임. 엔딩 6종, 한 회차 약 30분.

플레이: https://didonisus.github.io/haebogo/

## 고치는 법

1. `src/script1.txt`(4월 1일~17일)와 `src/script2.txt`(루트와 엔딩)에서 대본을 고친다.
2. `python3 build.py`를 실행하면 `index.html`이 새로 만들어진다.
3. 커밋하고 푸시하면 배포된다.

| 파일 | 내용 |
|---|---|
| `src/script1.txt`, `src/script2.txt` | 대본, 선택지, 호감도 |
| `src/index.src.html` | 화면 디자인 |
| `src/engine.js` | 게임 진행, 저장, 음악 |
| `src/img/` | 캐릭터·배경·타이틀·엔딩 CG |

글꼴은 고운돋움과 주아(SIL Open Font License 1.1)를 쓴다.
