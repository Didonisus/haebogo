# 이게 왜 연애가 됨?

선택지에 따라 결말이 갈리는 연애 시뮬레이션 게임. 엔딩 6종, 한 회차 약 40분.

플레이: https://didonisus.github.io/haebogo/

다른 게임: [완성하지 말아주세요](miwanseong/) · 플레이: https://didonisus.github.io/haebogo/miwanseong/

다른 게임: [범인은 고백하세요](gobaek/) · 플레이: https://didonisus.github.io/haebogo/gobaek/

## 고치는 법

1. `src/script1.txt`(4월 1일~17일)와 `src/script2.txt`(루트와 엔딩)에서 대본을 고친다.
2. `python3 build.py`를 실행하면 `index.html`이 새로 만들어진다.
3. 커밋하고 푸시하면 배포된다.

## 호감도에 따라 대사 바꾸기

무영 `m`, 진서 `j`, 새봄 `s`. 4월 7일까지는 호감도가 오르지 않는다. 4월 9일부터 찾아가면 1, 선택지에 따라 -1에서 2까지 바뀐다. 4월 17일 전까지 한 사람에게 쌓을 수 있는 최대치는 13이다.

```
&when m>=7
호감도가 7 이상일 때 나오는 대사
&else
그보다 낮을 때 나오는 대사
&fi
```

`h`는 솔직함 점수로 엔딩을 가른다. 해피엔딩을 보려면 상대 호감도도 9 이상이어야 한다.

## 메시지 장면 쓰기

```
&chat J 진서          대화방 열기. M J S는 개인, G는 단체방, C는 최 대리
@T: 오후 9:12         시각
@J: 바쁘냐            받은 메시지. [사진] [영상] [음성 메시지]로 시작하면 첨부, [삭제]는 지워진 메시지
@N: 아니              내가 보낸 메시지
&read 0               내 메시지 옆 숫자 바꾸기
&del 2                마지막 메시지 2개를 '삭제된 메시지입니다'로 바꾸기
&chat end
```

| 파일 | 내용 |
|---|---|
| `src/script1.txt`, `src/script2.txt` | 대본, 선택지, 호감도 |
| `src/index.src.html` | 화면 디자인 |
| `src/engine.js` | 게임 진행, 저장, 음악 |
| `src/img/` | 캐릭터·배경·타이틀·엔딩 CG |

글꼴은 고운돋움과 주아(SIL Open Font License 1.1)를 쓴다.
