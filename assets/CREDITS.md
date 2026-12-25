# 에셋 출처 · 저작권 기록

## 2026-11-19 · 지도 구역 열림 소리

지도에서 새 구역이 처음 열린 것으로 보일 때 한 번 나는 「잠금이 풀리고 반짝」 소리다. 과학34 공통 효과음 라이브러리(`_shared/sfx-library-20261117`, CC0만 모음)에서 2개를 그대로 복사했다(재인코딩 없음). 부드러운 열림 소리 뒤 0.12초에 작은 종소리를 겹쳐 생명 시계 단원 분위기에 맞췄다. 음량은 `src/game-audio.js`의 역할별 배율(LEVELS: 열림 2, 종 1.6)로 맞췄고 효과음 켜기/끄기 설정을 따른다.

| 파일 | 원본 | 출처 | 라이선스 |
|---|---|---|---|
| `audio/sfx/stage-open.mp3` (구역 열림) | 라이브러리 `sfx/open-01.mp3` · “maximize_008” · Kenney Interface Sounds 1.0 | [kenney.nl](https://kenney.nl/assets/interface-sounds) | CC0 |
| `audio/sfx/stage-twinkle.mp3` (열림 뒤 반짝) | 라이브러리 `sfx/twinkle-03.mp3` · “Fantasy_ui_Button_2.wav” · ZenithInfinitiveStudios | [freesound](https://freesound.org/people/ZenithInfinitiveStudios/sounds/376746) | CC0 (2026-11-17 원본 페이지 재확인) |

## 2026-11-18 · 성취 카드(지도 악당 격퇴 보상)

지도에서 태엽 도깨비를 물리치면(3타) 받는 카드 5장과 그 효과음이다. 카드 연출 코드(`src/reward-cards.js`·`src/reward-cards.css`)는 과학34 공통 모듈(`_shared/reward-cards`)을 그대로 복사했다.

효과음 5개는 과학34 공통 효과음 라이브러리(`_shared/sfx-library-20261117`, CC0만 모음)에서 그대로 복사했다(재인코딩 없음, 라이브러리 처리: 앞뒤 무음 제거·음량 정규화·모노 44.1 kHz MP3). 음량은 `src/game-audio.js`의 역할별 배율(LEVELS)로 맞췄고 효과음 켜기/끄기 설정을 그대로 따른다.

| 파일 | 원본 | 출처 | 라이선스 |
|---|---|---|---|
| `audio/sfx/card-whoosh.mp3` (카드 날아오기·보관함으로 날아가기) | 라이브러리 `sfx/wind-whoosh-03.mp3` · “Slow Swosh 40” · qubodup | [freesound](https://freesound.org/people/qubodup/sounds/60027) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/card-reveal.mp3` (카드 공개: 브론즈·실버·골드) | 라이브러리 `sfx/reward-01.mp3` · “Fantasy_ui_Button_3.wav” · ZenithInfinitiveStudios | [freesound](https://freesound.org/people/ZenithInfinitiveStudios/sounds/376745) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/card-epic.mp3` (카드 공개: 홀로·레전드) | 라이브러리 `sfx/reward-03.mp3` · “Achievement Happy Beeps Jingle” · CogFireStudios | [freesound](https://freesound.org/people/CogFireStudios/sounds/619838) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/card-slot.mp3` (보관함 칸 도착) | 라이브러리 `sfx/pickup-01.mp3` · “item-pickup-v1.wav” · DeltaCode | [freesound](https://freesound.org/people/DeltaCode/sounds/678384) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/card-complete.mp3` (5장 완성) | 라이브러리 `sfx/victory-jingle-01.mp3` · “Game Success Fanfare Short” · el_boss | [freesound](https://freesound.org/people/el_boss/sounds/677858) | CC0 (2026-11-17 원본 페이지 재확인) |

카드 그림 5종(`reward-cards/card-{1..5}-*.webp` 640×960, `reward-cards/thumb-{1..5}-*.webp` 96×144)은 2026-11-18 ChatGPT 앱의 Codex 내장 이미지 도구(GPT 이미지)로 이 프로젝트를 위해 생성했다. 지훈·도토 자세 그림과 각 장소 배경(`field-scenes.js`의 방 배경, 시계탑은 깨어난 모습)을 화풍 참고로 붙였고, 글자 없이 생성한 뒤 테두리·별·이름은 코드로 올린다. 원본 PNG는 저장소에 넣지 않았다.

## 2026-11-17 · 지도 악당 공격음·타격음

과학34 공통 효과음 라이브러리(`_shared/sfx-library-20261117`, CC0만 모음)에서 7개를 그대로 복사했다(재인코딩 없음, 라이브러리 처리: 앞뒤 무음 제거·음량 정규화·모노 44.1 kHz MP3). 동물의 한살이 단원에 맞춰 부드러운 팝·베개 타격·덤불 바스락·반짝 퇴장으로 골랐다. 음량은 `src/game-audio.js`의 역할별 배율(LEVELS)로 기존 Kenney UI 효과음보다 조금 작게 맞췄고, 효과음 켜기/끄기 설정을 그대로 따른다.

| 파일 | 원본 | 출처 | 라이선스 |
|---|---|---|---|
| `audio/sfx/map-swing.mp3` | 라이브러리 `sfx/attack-swing-03.mp3` · “SWOSH-01 44.1kHz.flac” · qubodup | [freesound](https://freesound.org/people/qubodup/sounds/59988) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/map-hit-light.mp3` | 라이브러리 `sfx/hit-light-02.mp3` · “cartoon pop or drip” · AlaskaRobotics | [freesound](https://freesound.org/people/AlaskaRobotics/sounds/221091) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/map-hit-heavy.mp3` | 라이브러리 `sfx/hit-heavy-02.mp3` · “Loud Pillow Hit 2.wav” · saturdaysoundguy | [freesound](https://freesound.org/people/saturdaysoundguy/sounds/388035) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/map-exit.mp3` | 라이브러리 `sfx/villain-exit-04.mp3` · “Sparkling Star 01.wav” · MATRIXXX_ | [freesound](https://freesound.org/people/MATRIXXX_/sounds/462095) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/map-appear.mp3` | 라이브러리 `sfx/leaf-rustle-01.mp3` · “bushmovement.wav” · j1987 | [freesound](https://freesound.org/people/j1987/sounds/106114) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/map-bump.mp3` | 라이브러리 `sfx/hurt-bump-01.mp3` · “LowHit_01.wav” · Faulkin | [freesound](https://freesound.org/people/Faulkin/sounds/336495) | CC0 (2026-11-17 원본 페이지 재확인) |
| `audio/sfx/map-victory.mp3` | 라이브러리 `sfx/victory-jingle-04.mp3` · “game-win.mp3” · mickleness | [freesound](https://freesound.org/people/mickleness/sounds/269198) | CC0 (2026-11-17 원본 페이지 재확인) |

연결 지점(`src/map-encounters.js` → `src/game-app.js` tone): 공격 버튼 입력 1·2타는 휘두름+가벼운 타격(2타는 재생 속도 0.86으로 낮게), 3타는 휘두름+묵직한 타격+퇴장음(0.34초 뒤, 퇴장 동작 중). 타격음은 입력 0.06초 뒤 움찔 동작이 가장 클 때 난다. 접촉 피격은 기존 캐릭터별 1.05초·전체 0.3초 간격 그대로 한 번, 등장음은 악당이 화면에 처음 들어올 때 페이지당 한 번(1.5초 안에 여럿이면 한 번), 승리 징글은 모든 악당 격퇴 뒤 피날레 창을 열 때(피날레 영상은 무음이라 겹치지 않음).

기존 효과음 점검(2026-11-17): 코드가 참조하는 `audio/*.wav` 12개가 모두 있고 `audio/manifest.json`의 SHA-256과 일치하며 빌드에 포함된다. Kenney 10개는 아래 0.7.0 기록, `bell.wav`(Fupi “Correct bell”, [OpenGameArt](https://opengameart.org/content/correct-bell))와 `wind.wav`(BMacZero “Clock Wind Sounds”, [OpenGameArt](https://opengameart.org/content/clock-wind-sounds))는 2026-10-29 추가분으로 CC0이며 출처·해시는 `audio/manifest.json`의 `additional`에 있다(이 파일에 빠져 있던 기록을 여기 보탠다). 교체한 기존 파일은 없다.

## 2026-10-25 · 화면 고도화 그림

- 힉스필드(gpt_image_2_5)로 4장을 생성했다. 원본 PNG는 `field/source/*-20261025.png`, 실행 WebP는 `field/`에 있다.
  - `garden-seasons-v1.webp`: 사계절 정원 야외 배경. 이전 `game/bg6.webp`(실내 서재)의 구도와 지도 `expedition/forest-world.webp`의 정원 부분을 참고 이미지로 넣었다.
  - `paper-card-v1.webp`: 표본·관찰 카드용 종이 카드. 활동 화면에서 9분할로 늘려 쓴다.
  - `doto-map-v1.webp`: 구역 입장 로딩 그림. 기존 도토 원본(`field/source/doto-20261022.png`)을 참고했다.
  - `reward-rays-v1.webp`: 보상 화면 광채.
- `expedition/forest-world-title.webp`는 첫 화면 배경용으로 기존 지도 그림을 같은 해상도로 다시 압축한 복사본이다(새로 그린 그림이 아님).

## 2026-10-25 · 3D 모델 기본 이미지

- 메시(Meshy) image-to-3D 입력용 기본 이미지 14장을 `models/source/`에 모았다. 나비 어른벌레 3/4 자세, 시간 손잡이·관찰 센서·계절 나침반 3/4 각도, 도토 A자세 5장은 힉스필드(gpt_image_2_5)로 기존 그림을 참고 이미지로 넣어 새로 생성했다. 나머지 9장은 기존 원본을 잘라 정사각형으로 맞춘 복사본이다.
- 생성 프롬프트·작업 ID·원본 대응은 `models/source/generation.json`, 제작 목록과 복붙용 프롬프트는 `../docs/3d/3D-MODEL-BRIEF.md`에 있다. 이 이미지들은 배포본에 들어가지 않는 제작 자료다. GLB는 아직 없다.

## 2026-10-24 · 마을 여행 인트로·아웃트로 새 버전

- 사용자 요청에 따라 정면 정적 구도를 마을 전경·골목 이동·연구소 입퇴장·다리 횡단·넓은 계곡으로 바꾼 초기 이미지 6장을 내장 OpenAI image_gen으로 새로 생성했다.
- `video-production/20261024-motion/`에 원본 PNG를 보관한다. 사용한 참조와 실제 생성 프롬프트는 `../docs/video-production/20261024-motion/image-prompts.json`, 생성 출력·치수·SHA-256은 같은 폴더 `asset-manifest.json`에 기록했다. 기존 지훈·잎새·도토와 마을 자산을 외형·세계관 참조로 사용했다.
- 영상 프롬프트 6개·장면 연결·자막·기존 음악 편집안은 같은 폴더 README/production.json/SRT에 있다. 실제 동영상은 생성하지 않았으며 이 PNG들은 게임 런타임에 연결하지 않은 제작 자료다. 이전 `20261024/` 버전은 보존했다.

## 2026-11-10 · 지정 글꼴 교체(검수 반영)

- 화면·Phaser 글자·연구 노트·PNG 출력의 글꼴을 모두 나눔스퀘어네오(네이버, SIL OFL 1.1)로 바꿨다. 수정하지 않은 로컬 가변 WOFF와 `fonts/NanumSquareNeo-OFL.txt`를 함께 배포한다. 출처·해시는 `fonts/README.md`에 있다.
- 아래 기록의 Jua·Nanum Pen Script는 이전 버전에 대한 설명이다. 두 글꼴 파일은 출처 보존용으로 남겨 두며 실행 화면에서는 쓰지 않는다.

## 2026-10-24 · 관찰 도구·생물·영상 제작 자료

- 관찰 돋보기·연구노트, 같은 품종의 개 3단계는 기존 중단 작업에서 내장 OpenAI image_gen으로 생성했다. `field/observation-notebook-generation.json`, `field/dog-life-generation.json`에 생성 기록을 보관한다. 원본은 `field/source/`, 실행 WebP는 알파를 유지한다.
- 온전한 잎 참고 모형·목질 줄기가 있는 장미는 `field/science-recovery-generation.json`의 프롬프트로 생성했다. 각각 `leaf-isolated-v1.webp`, `rose-shrub-v1.webp`이며 불투명 배경 및 잘못 연결된 배경 그림을 대신한다.
- 연구노트 글씨는 Nanum Pen Script, SIL OFL이다. 로컬 WOFF2와 `fonts/NanumPenScript-OFL.txt`를 배포한다.
- 인트로·파이널 기준 이미지 6장과 지훈 3패널은 이전 생성 결과를 복구했다. `../docs/video-production/20261024/asset-manifest.json`에 원본 해시와 대응 경로를 보관한다. 영상 생성 프롬프트·자막은 같은 폴더 README/SRT에 있다. 실제 인트로·파이널 동영상 파일은 생성하지 않았다.
- care/seasons 개념 영상은 같은 개체와 새잎·다음 세대 구분을 반영해 재렌더했다. 검증: `../docs/reviews/SCIENCE-RECOVERY-20261024.md`.

## 2026-10-24 · 사용자 제공 메인·엔딩 테마

- 사용자가 Suno로 제작해 제공한 `Main_The Garden Blooms.mp3`와 `Final_Rising Motif.mp3`를 각각 `audio/music/main-theme.mp3`, `audio/music/ending-theme.mp3`로 정리했다. 재인코딩하지 않았으며 이동 전후 SHA-256이 일치한다.
- 메인 곡은 67.88초, 엔딩 곡은 172.8초다. 두 곡 모두 스테레오 48kHz MP3이며 길이·원래 파일명·해시는 `audio/music/manifest.json`에 기록했다. 기존 Kenney 효과음의 CC0 고지와 별도로 관리한다.
- 2026-10-24 사용자 확인: 두 곡 모두 생성 당시 유료 요금제를 사용했다. 이 기록은 사용자의 확인에 근거하며, 계정을 직접 열람하거나 영수증을 검증한 기록은 아니다.

## 2026-10-23 · 시작 화면 제목 로고

- ‘생명 시계 연구실’ 두 줄 제목은 내장 OpenAI image_gen으로 생성했다. 원문 프롬프트와 출력 ID는 `field/title-logo-generation.json`, 투명 배경 PNG 원본은 `field/source/title-logo-v1-20261023.png`에 보존한다.
- 실행용 `field/title-logo-v1.webp`는 1200×668, 201,540 bytes다. 글자를 다시 그리거나 배경을 합성하지 않고 알파를 유지하며 크기와 형식을 최적화했다. 기존 지도·지훈·잎새·도토는 그대로 재사용한다.

## 2026-10-22 · 0.7.0 영상·소리·조력자

- 효과음 10개: [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds), [Impact Sounds](https://kenney.nl/assets/impact-sounds), CC0 1.0. 공식 다운로드의 고지 원문을 `audio/KENNEY-INTERFACE-LICENSE.txt`, `audio/KENNEY-IMPACT-LICENSE.txt`에 동봉한다. OGG를 mono 44.1kHz WAV로 변환하고 피크를 제한했다. `audio/manifest.json`에 원본 이름과 출력 해시를 기록한다. 외부 재생 요청 없이 로컬 제공하며, Kenney의 CC0 자료에는 프로젝트 자체 자료의 재배포 제한을 적용하지 않는다.
- 도토: 내장 OpenAI image_gen으로 새로 만든 투명 배경 다람쥐. `field/doto-generation.json`에 프롬프트·출력 ID·해시, `field/source/doto-20261022.png`에 원본을 보존한다. 실행용 WebP는 420×440, 알파 보존이다.
- 개념 영상 5편: 기존 프로젝트 생물·도구 그림과 자체 작성 SVG 모션을 sharp와 로컬 FFmpeg로 조합했다. 각 12초, 무음, H.264 MP4·VP9 WebM·포스터. 영상 내 한국어는 `field-concepts.js`의 DOM 자막과 범례다. `scripts/render-concepts.mjs`로 재제작할 수 있다. 도구 실행 파일과 원본은 배포하지 않는다.
- 이전 기록의 “영상·음원 파일 없음”은 당시 버전에 대한 설명이다. 현재 빌드에는 위 영상과 효과음이 포함된다.

## 도구·라이선스 검토 (2026-10-21)

| 도구·자료 | 쓰는 곳 | 라이선스·확인 근거 | 판정·조치 |
|---|---|---|---|
| Phaser 3.90.0 | 게임 엔진, 로컬 `vendor/` | MIT. 공식 v3.90.0 라이선스와 보관본 일치 | PASS. `vendor/PHASER-LICENSE.md`를 함께 배포 |
| Jua Regular 1.001 | 제목·본문용 로컬 웹폰트 2개 | SIL Open Font License 1.1. 폰트 내부 이름·버전·저작권 및 Google Fonts 원문 확인 | PASS. `fonts/Jua-OFL.txt`와 함께 배포. 바이너리 수정 없음 |
| 신규 관찰장 배경 | `field/observation-clearing.webp` | 내장 OpenAI image_gen, 2026-10-21, 생성 ID·원문 프롬프트 보관 | 생성 기록 확인. OpenAI 출력물 조건 확인, 인물·브랜드·외부 스톡 없음 |
| 기존 AI 그림 | `game/`, `expedition/`의 원본 대응 manifest | OpenAI 생성 기록과 최초 사용자 제공 ChatGPT 파일명·대응표 | 생성 출처 확인. 이전 계정·요금제 영수증은 저장소에 없으므로 이를 확인했다고 표시하지 않음 |
| 직접 작성 SVG | 홈·이전·소리·설정·활동 아이콘 | 프로젝트 자체 작성 | 외부 유료 아이콘·이모지 사용 없음 |
| npm 의존성·제한 도구 | 루트와 리뷰 보존본의 package.json 4개 | dependencies/devDependencies 없음. 배포 엔진은 위 Phaser | Remotion·유료 키트·NC/ND 자료·GPL 런타임 번들 발견 안 됨 |

확인한 1차 문서: [Phaser 3.90.0 MIT](https://github.com/phaserjs/phaser/blob/v3.90.0/LICENSE.md), [Google Fonts Jua OFL](https://github.com/google/fonts/blob/main/ofl/jua/OFL.txt), [OpenAI 이용약관의 Content 항목](https://openai.com/policies/row-terms-of-use/). 출력물의 권리 귀속과 입력 자료를 제공할 권한은 별개이며, 이 기록이 미확인 계약을 대신하지 않는다.

### 이번에 추가·재사용한 자료

- 관찰장: `field/source/observation-clearing-20261021.png` 원본 3,134,046 bytes → `field/observation-clearing.webp` 438,524 bytes, 1586×992. 기존 숲 지도와 같은 색·재질로 생성한 별도 장면이며 생물·문자·UI가 그려져 있지 않다. 생물 표본은 게임에서 합성한다. `field/prompt.txt`, `field/manifest.json`, `scripts/prepare-field-assets.py`로 대응한다.
- 지도·지훈의 관찰/돌봄/시간/이야기 4동작과 도구 4개는 기존 2026-10-18 생성물을 그대로 재사용한다. 투명 배경과 완전한 손·발·도구 범위를 육안 확인했다. 신규 캐릭터 생성 없음.
- Jua는 기존 `1udangtangtang` 프로젝트에서 같은 WOFF2를 복사했다. 한국어 368,172 bytes, 라틴 16,620 bytes. 출처·해시·내부 메타데이터는 `fonts/README.md`에 기록했다. 기존 보관 고지의 2017 표제는 공식·바이너리 표기에 맞춰 바로잡았고 OFL 본문을 보존했다.
- 전체 파일명·크기·화상 크기·SHA-256·정적 참조는 `asset-inventory-20261021.json`에 기록한다. 원본과 이전 그림은 삭제하지 않는다.

## 2026-10-18 이전 제작 이력

2026-10-18. 이 파일은 확인된 제작 이력과 라이선스를 기록한다. 제공 이미지의 권리자·공개 배포 허락 범위를 임의로 정하지 않는다.

| 자료 | 확인한 출처 | 현재 사용과 조건 |
|---|---|---|
| 최초 배경·타이틀·캐릭터 PNG | 사용자가 제공한 `ChatGPT Image 2026년 9월 23일…` 파일. 대응표는 `assets/README.md` | 원본 보존. 제공 주체와 권리자 이름·플랫폼 이용 조건은 별도 확정 필요 |
| 생물·도구·계절·지도 이미지 | `assets/generated/manifest.json`, `assets/adventure/manifest.json`에 OpenAI image_gen 제작 기록과 프롬프트 위치 있음 | 생성형 AI 이미지임을 앱 정보에 고지. 과학 내용은 모의 관찰용 도해 |
| 초기 Phaser 런타임 이미지 60개 | `assets/game/manifest.json`에 원본 경로, 출력 경로, 전후 크기, 용량 기록 | 기존 그림을 크기 조정한 WebP 사본. 당시 Phaser 전환에서 신규 이미지 생성 없음 |
| Phaser 3.90.0 | 공식 Phaser 배포의 고정 버전 | MIT. `vendor/PHASER-LICENSE.md`를 배포 빌드에 포함 |
| 당시 글꼴 | 운영체제 기본 Malgun Gothic / sans-serif | 2026-10-18에는 외부 폰트 파일 배포 없음. 현재 Jua는 위 검토표 참조 |
| 교육 내용 | 교육부 2022 개정 과학과 교육과정, moe.go.kr | [4과04-01]~[4과04-03]과 활동을 연결. 앱 문구는 요약이며 교과서 원문·삽화를 복제한 자료가 아님 |
| 학생 산출물 | 현재 브라우저에서 만든 그림·핀·조건·메모·선택 | 실제 수행 데이터로 이야기와 PNG를 구성. 외부 자동 전송 없음 |

영상·음원 파일은 현재 빌드에 없다. 도입/엔딩 영상은 별도 제작 캔버스에 요청안을 준비했다.

공개 배포 전에 프로젝트 소유자가 제작 주체·저작권자 표기·플랫폼 이용 조건을 확정해야 한다. 이 기록은 모든 제공 자료의 법적 권리를 확인했다는 의미가 아니다. 엔진 MIT 조건을 프로젝트 그림의 이용 조건과 혼합하지 않는다.

원본·이전 버전 에셋은 삭제하지 않았다. `app.js`, `adventure.js`, `inquiry-ui.js`와 이전 이미지 폴더는 보존 대상이다. 0.4.0 빌드는 `assets/game/` 사본만 포함했으며, 0.5.0의 추가 자산은 아래에 기록한다.

## 0.5.0에서 이어서 적용한 그림

`assets/expedition/source/forest-world.png`, `jihoon-actions.png`, `explorer-tools.png`는 중단된 2026-10-18 세션의 내장 OpenAI image_gen 생성 결과다. 생성 완료된 세 자료를 재사용했으며 새 생성 API/CLI는 호출하지 않았다. `assets/expedition/generation.json`에 당시 실제 프롬프트와 생성 ID를 기록했다. 지훈은 당시 프로젝트 캐릭터 기준의 얼굴·복장·비율을 따르도록 요청한 자료다.

숲 지도와 지훈의 관찰·돌봄·시간·이야기 동작, 시간 손잡이·관찰 센서·계절 나침반·이야기 카메라를 런타임에 연결했다. `manifest.json`과 `scripts/prepare-expedition-assets.py`가 원본/준비 사본을 대응한다. 도구는 생성 아틀라스의 칸 경계를 넘는 부분이 있어 연결된 알파 영역을 분리해 옆 도구의 조각을 제거했다. 이는 기존 생성 결과의 실행용 준비이며 새 그림 생성이 아니다. 원본의 투명도를 보존했다.

현재 배포 빌드는 `assets/game/`와 `assets/expedition/`에서 실제 참조되는 68개 이미지를 포함한다. `source/`, 원본 PNG, 프롬프트, QA 자료는 실행 패키지에서 제외한다. 이전 60개 사본의 원본 대응은 기존 `assets/game/manifest.json`에 그대로 남아 있다.

## 3D 모델 (2026-10-26)

`assets/models/*.glb` 5개는 Meshy Image to 3D 생성 결과다. 기본 이미지는 `assets/models/source/`(출처는 `source/generation.json`과 `docs/3d/3D-MODEL-BRIEF.md`). 받은 원본은 `assets/models/raw/`(git 제외)이고, 게임용은 텍스처만 1024 WebP로 줄였다(알은 삼각형도 줄임). 대응표는 `assets/models/README.md`. 실행 엔진 three.js 0.170.0은 MIT(`vendor/THREE-LICENSE.md`)이며 모델의 이용 조건과 섞지 않는다. 공개 배포 전에 Meshy 요금제의 상업·배포 이용 조건을 프로젝트 소유자가 확인해야 한다.

## 2차 그림 주문 (2026-10-26) — 1~24번

사용자가 `docs/image-prompts-greenhouse.html`의 프롬프트로 AI 이미지 생성 도구에서 만들어 넣은 그림이다. 원본 PNG(1024×1024, 투명 배경)는 `_source/original-png/`(git 제외)에 두고, 게임용은 WebP로 줄여 `assets/game/`에 넣었다. 공개 배포 전에 생성 도구의 상업 이용 조건을 프로젝트 소유자가 확인해야 한다.

| 주문 번호 | 원본 | 게임용 (ART 키) | 크기 | 쓰는 곳 |
|---|---|---|---|---|
| 1 | pale-recover-1.png | pale-recover-1.webp (`paleRecover1`) | 640px · 59KB | 햇살 온실 빛 사례 · 며칠 뒤 |
| 2 | pale-recover-2.png | pale-recover-2.webp (`paleRecover2`) | 640px · 80KB | 빛 사례 · 새잎이 자란 뒤, 돌봄 기록 |
| 3 | dry-recover-1.png | dry-recover-1.webp (`dryRecover1`) | 640px · 84KB | 물 사례 · 하루 뒤 |
| 4 | thermometer.png | thermometer.webp (`thermometer`) | 640px · 18KB | 씨앗 연구소 온도 조건 (빨간 기둥은 코드) |
| 5 | heat-mat.png | heat-mat.webp (`heatMat`) | 640px · 38KB | 따뜻하게 둔 화분 B 밑 |
| 6 | watercan-pour.png | watercan-pour.webp (`watercanPour`) | 640px · 71KB | 물 주기 연출 |
| 7 | field-camera.png | field-camera.webp (`fieldCamera`) | 512px · 61KB | 노트 촬영 연출 |
| 8 | photo-frame.png | photo-frame.webp (`photoFrame`) | 512px · 27KB | 노트 사진 테두리 |
| 9~16 | sort-turtle/whale/cat/snake/forsythia/persimmon/rice/sunflower.png | sort-*.webp (`sortTurtle` 등) | 400px · 16~66KB | 사계절 정원 생물 탐정 분류 카드 |
| 17 | tower-room-sleep.png | tower-room-sleep.webp (`towerRoomSleep`) | 1600×1000(16:10 가운데 자름) · 310KB | 시계탑 배경 · 잠든 모습 |
| 18 | tower-room-awake.png | tower-room-awake.webp (`towerRoomAwake`) | 1600×1000 · 362KB | 시계탑 배경 · 깨어난 모습 |
| 19 | tower-emblems.png | tower-emblem-0~3.webp (`towerEmblem0`~`3`) | 4장으로 자름 · 256px | 시계 네 칸 지역 문장 |
| 20 | tower-gears.png | tower-gear-large/medium/small.webp | 3장으로 자름 | 기록을 끼울 때 도는 톱니 |
| 21 | tower-evidence-board.png | tower-evidence-board.webp (`towerEvidenceBoard`) | 1600×1000 · 330KB | 증거 잇기 배경 |
| 22 | tower-bell.png | tower-bell.webp (`towerBell`) | 360px · 27KB | 관찰 약속 종 |
| 23 | tower-medal.png | tower-medal.webp (`towerMedal`) | 400px · 25KB | 마지막 보상 메달 |
| 24 | ending-forest.png | ending-forest.webp (`endingForest`) | 1280×720 · 361KB | 엔딩 장면 |

이전 엔딩 영상(18번과 24번을 ffmpeg로 확대·축소해 이어 붙인 12초 무음 영상)은 새 파이널 영상으로 바뀌어 `_unused/ending-mp4-20261026/ending.mp4`로 옮겼다. 시험 삼아 만든 WebM은 `_unused/ending-webm-20261026/`에 있다.

### 인트로·파이널 영상 (2026-10-27)

사용자가 제작해 제공한 인트로·파이널 영상(1920×1080 HEVC, 30fps, 무음 트랙)을 원본 그대로 `_source/video/intro-master-20261027.mp4`(17.4초), `_source/video/final-master-20261027.mp4`(24.5초)로 옮겼다. 게임용은 ffmpeg(h264_qsv)로 1280×720 H.264 High · 약 2.8Mbps · faststart · 소리 트랙 없음으로 다시 만든 `assets/video/intro.mp4`(5.7MB), `assets/video/final.mp4`(8.1MB)이다. 첫 프레임 `intro-poster.jpg`·`final-poster.jpg`와 파이널 21초 지점 장면 `final-still.jpg`(엔딩 기록 화면 그림)를 함께 뽑았다. 자막·장소 표시·도장 연출은 영상에 굽지 않고 `src/field-cinema.js`가 화면 위에 올리며, 소리는 게임 배경 음악(인트로 main-theme, 파이널 ending-theme)을 그대로 쓴다.

2026-11-15: 게임용 파이널의 3.60–7.80초 구간을 씨앗 연구소의 실험 준비 장면으로 교체했다. 게임에 쓰이는 온실 배경과 0일차 화분 그림으로 같은 흙과 콩 세 알씩 넣은 두 화분을 보여 준다. 교체 대사는 게임의 지훈 음성을 기준으로 Qwen3-TTS에서 합성한 뒤 기존 배경 음악 위에 맞췄다. 원본 마스터와 나머지 장면의 흐름은 유지했다.

2026-11-18: 위 파이널 3.60–7.80초의 Qwen3-TTS 대사는 앱에서 들리지 않게 했다. 재생 중 그 구간만 영상 소리를 끄고, 같은 배경 음악 위에 ElevenLabs "taemin"(eleven_v4, 친구 대화의 지훈과 같은 목소리)으로 다시 읽은 `audio/jihoon-film-seed-mix.mp3`를 재생한다. 영상 파일은 그대로다. 인트로 카드·첫 임무·엔딩·개념 영상 자막 음성(`audio/jihoon-*.mp3`)도 같은 목소리다. 지도 악당 태엽 도깨비 말풍선(`audio/goblin-*.mp3`)은 ElevenLabs "Man Bo"(eleven_v4). 도토의 모든 음성(힌트 `audio/doto-hints-el/*.mp3` 67줄, 친구 대화 `audio/npc-dialogue/el-doto-*.mp3`, 관찰 메모 `audio/doto-memo-el/*.mp3`)은 ElevenLabs "Deok su"(eleven_v4, 피치 편집 없음)로 새로 만들었다. 예전 Higgsfield Jake 세트(`audio/doto-hints/`)와 Jusen 대화(`audio/npc-dialogue/doto-*.mp3`)는 보관만 하고 앱에서 쓰지 않는다. ElevenLabs Creator 유료 요금제 생성물(상업 이용 가능, 2026-11-18 계정 조회로 확인: 같은 날 Starter에서 Creator로 올림). 줄별 출처는 `docs/VOICE-FILL-20261118.json`.

2026-11-19: `video/intro.mp4`, `video/final.mp4`에는 2026-11-13부터 내레이션이 섞인 소리 트랙이 있다(위 2026-10-27 항목의 "소리 트랙 없음"은 그때 기준). 이 내레이션은 ElevenLabs로 생성했다(2026-11-19 사용자 확인). 생성 당시 ElevenLabs 유료 요금제(Starter)를 구독 중이었고 상업 이용이 가능하다. 목소리 이름과 생성 ID는 저장소에 남아 있지 않다.

## 2026-11-22 인증서 테두리

`assets/field/certificate-frame-20261122.webp`는 Codex 기본 이미지 생성 도구로 만든 나비 한살이·새싹·계절 잎 테두리입니다(210668바이트, 1800×1273). 원본과 프롬프트는 `assets/source/certificate-20261122/`에 보관합니다. 권리 장부 IMG-CERT-04.


## 2026-11-23 인증서 촛농 봉인

사용자가 이번 작업에 직접 제공한 투명 PNG 원본을 알파를 유지한 768px WebP로 변환하여 사용. 원본: 공통 작업 폴더 `_scratch/certificate-wax-20261123/assets/user-wax-seal-reference.png`. 배포본: `assets/ui/certificate-wax-seal-20261123.webp`. 프로젝트별 문구는 별도 텍스트로 합성하며 생성 AI 이미지로 기재하지 않음.

## 2026-12-22 도토 힌트 음성 2줄(단계 단서)

나비의 숲 「단계 단서」 활동의 도토 힌트 두 줄(`assets/audio/doto-hints-el/film-reason-0.mp3`, `film-reason-1.mp3`)을 기존 도토 목소리 그대로 ElevenLabs API("Deok su", `eleven_v4`)로 만들었습니다. 음량은 다른 도토 대사와 같은 규격(-16.5 LUFS 안팎, 모노 44.1kHz 96kbps)으로 맞췄고, Whisper 받아쓰기로 문장을 확인했습니다. 줄마다 생성 ID·해시는 `assets/audio/doto-hints-el/provenance.json`에 있습니다. 권리 장부 L31.


## 2026-12-25 씨앗 그림 2장과 도토 힌트 음성 8줄

사계절 정원 「작년 식물 찾기」에서 떨어진 씨앗을 보여 주는 그림 두 장(`assets/game/apple-seeds-v1.webp`, `assets/game/balsam-seed-pile-v1.webp`)을 Codex 기본 이미지 생성 도구(GPT 이미지)로 만들었습니다. 투명 배경 PNG를 512px WebP로 줄이고 가장자리의 아주 옅은 번짐만 지웠습니다.

화면 문장이 바뀐 도토 힌트 6줄(`film-reason-1`, `symptom-0`, `animal-birth-0`, `animal-birth-1`, `seasons-1`, `plant-identity-1`)을 다시 만들고, 동물 카드가 나올 때 쓰는 2줄(`transfer-animal-0`, `transfer-animal-1`)을 더했습니다. 기존 도토 목소리 그대로 ElevenLabs API("Deok su", `eleven_v4`)이며, 음량 규격과 받아쓰기 확인은 이전 줄과 같습니다. 줄마다 생성 ID·해시는 `assets/audio/doto-hints-el/provenance.json`에 있습니다.

같은 날 두 번째 단서 3줄(`symptom-1`, `care-1`, `transfer-1`)도 문장을 바꾸어 같은 목소리와 모델로 다시 만들었습니다.

나비의 숲 「한살이 놀이」에 쓰는 그림 일곱 장(`assets/game/life-*-v1.webp`: 배추밭, 새 잎, 먹이 잎, 먹힌 잎, 알, 애벌레, 번데기)도 같은 날 Codex 기본 이미지 생성 도구(GPT 이미지)로 만들었습니다. 배추흰나비 애벌레가 먹는 배추 잎으로 그렸습니다. 크기를 줄이고 가장자리의 옅은 번짐을 지웠으며, 알·애벌레·번데기에는 부드러운 그림자를 넣고 애벌레와 번데기는 조금 밝게 했습니다. 놀이에 맞춘 도토 힌트 네 줄(`film-reason-0`, `film-reason-1`, `generation-0`, `generation-1`)도 같은 목소리와 모델로 다시 만들었습니다.
