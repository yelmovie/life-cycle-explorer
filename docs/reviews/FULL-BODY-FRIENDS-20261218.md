# 친구 대화 전신 (2026-12-18, 0.9.30)

- 공통 지침 `_shared/REMAINING-FIX-20261217.md` 4번(사용자 요청: 하반신이 잘려 보이는 인물을 다리까지, 입 움직임은 그대로). 친구 대화의 지훈·잎새·도토와 지도 도토 힌트가 허리에서 잘린 그림이었다.
- 몸은 게임에 있던 전신 그림을 그대로 썼다(`adventure/source/jihoon-explore.png`·`ipsae-guide.png`, `field/source/doto-20261022.png`). 다른 입 모양 한 장씩만 새로 만들어 입 부분만 옮겼다(`_shared/talking-atlas.mjs`). 파일은 `assets/npc-dialogue/*.webp` 1440×720 두 칸이고 CSS는 바꾸지 않았다.
- 확인: `npm test` 220/220, `npm run check` 59개, `npm run build` 통과. 1280×800·1024×768·915×412·1883×846에서 발이 대화창 위쪽 선에 닿고 힌트의 도토도 온몸이 보인다. 말할 때 두 칸이 번갈아 나오고 동작 줄이기에서는 멈춘다.
- 배포: 커밋 `ef0b842`, Pages `https://e855bb22.life-clock-lab.pages.dev`. 운영 `npc-dialogue` 세 파일과 `src/game-info.js` 해시가 같고 운영 화면도 같은 자리로 나온다.
- 남은 문제(이번 범위 밖, 전부터 있던 것): 세로 화면(412×915)에서 친구 대화를 열면 어두운 배경만 보인다. `src/game.css`의 세로 규칙이 창 내용을 숨기는데, `src/character-dialogue.css` 20행이 「가로로 돌려 줘」 안내(`.modal-portrait`)까지 끈다.

## 2차: 세로 폰에서 친구 대화가 어둡게만 보이던 것 (12-18, 0.9.31)

- 원인: `src/character-dialogue.css`가 대화 화면에서 `.modal-portrait`(「화면을 가로로 돌리면 …」 안내)까지 숨겼다. 세로에서는 `src/game.css`가 모든 대화의 본문을 숨기고 이 안내를 보여 주는 게 게임 규칙이라, 안내 없이 어두운 배경만 남았다.
- 고친 것: 대화 화면의 숨김 목록에서 `.modal-portrait`만 뺐다. 다른 대화와 똑같이 세로에서는 크림색 안내가 화면을 덮는다.
- 커밋 `1b8d18a`, 배포 `https://13ea6ea1.life-clock-lab.pages.dev`.
- 확인: `npm test` 220/220, `npm run check` 59개 파일, 빌드 OK. 로컬 빌드와 운영에서 잎새를 고른 채 1280×800·1024×768·915×412(안내 꺼짐, 대화 보임) → 412×915(안내 보임, 초점이 안내로) → 915×412·1280×800(안내 꺼짐, 잎새와 같은 대사 그대로)를 쟀다. 운영 `src/character-dialogue.css`·`src/game-info.js` 해시가 배포본과 같다.
- 못 본 것: 실제 폰을 돌려 보지는 않았다(크롬 화면 크기만 바꿈). 세로일 때도 대사 음성은 계속 나올 수 있다(다른 대화와 같은 동작이라 손대지 않음).
