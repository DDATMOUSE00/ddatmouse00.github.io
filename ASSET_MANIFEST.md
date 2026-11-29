# 이미지·GIF 및 기술 구조도 목록

기존 게임 화면과 구조도는 제공된 Notion에서 다운로드했고, Parrycing 플레이 화면은 사용자가 제공한 Parrycing.pdf 4쪽의 원본 이미지를 추출했습니다. 가상 게임 이미지를 생성하지 않았습니다. GIF 정지 이미지는 같은 원본의 첫 프레임을 추출한 파일입니다. 원본 파일은 보존했습니다.

| 프로젝트 | 원본 파일 | 사용 위치 |
| --- | --- | --- |
| Pot’s On! | pots-on-gameplay.png | 홈 대표, 상세 상단, PDF |
| Sequence / Sequence+ | sequence-shop.gif | 홈·상세 재생/정지, PDF 정지 프레임 |
| One Lives | one-lives-shadow-battle.png | 홈·상세·PDF |
| 쥔화 / RAT.volution | ratpedia.gif | 홈·상세 재생/정지, PDF 정지 프레임 |
| Parrycing2 | parrycing2.png | 홈·상세·PDF; 원본은 타이틀 화면 |
| 회사좀 가겠다는데 왜 다 부서지는데! | gorilla-gameplay.gif | 홈·상세 재생/정지, PDF 정지 프레임 |
| 연료가 부족해 | fuel-gameplay.gif | 홈·상세 재생/정지, PDF 정지 프레임 |
| Parrycing | parrycing-gameplay.png | 홈·상세·PDF. 제공 PDF 4쪽의 실제 플레이 이미지 |

## 기존 기술 구조도 7개

Pot’s On! 상세 페이지에 원본 SVG를 사용하고, 처리 흐름은 반응형 HTML로도 구현했습니다. PDF에는 인쇄용 흐름 블록을 사용했습니다.

- `pots-hit-flow.svg`: 타격·OnHit·상태이상
- `pots-save-pipeline.svg`: 체크포인트 저장·검증·교체
- `pots-log-flow.svg`: 로그 수집·전송
- `pots-tooltip-flow.svg`: 툴팁 데이터·표시
- `pots-contribution-flow.svg`: 전투 통계 갱신
- `pots-localization-flow.svg`: 번역·폰트 검증
- `pots-achievement-flow.svg`: Steam 도전과제·통계

다른 프로젝트의 핵심 처리 흐름도 기존 Notion 설명을 바탕으로 HTML로 구현했습니다. HTML 흐름 블록은 기술 설명이며 실제 게임 화면으로 표시하지 않습니다.

## 누락·추가 확보하면 좋은 자료

| 자료 | 현재 상태 | 현재 처리 |
| --- | --- | --- |
| Parrycing 실제 플레이 이미지 | 제공 PDF 4쪽에서 확보 완료 | 마지막 12쪽의 개인 제작 게임 모음은 사용하지 않음 |
| One Lives 실제 플레이 GIF/영상 | 현재 확보 자료는 PNG 정지 이미지 | 그림자 전투 GIF 또는 원본 영상 필요 |
| Parrycing2 실제 플레이 GIF/영상 | 현재 확보 자료는 PNG 타이틀 화면 | 주행·드리프트·패링 GIF 또는 원본 영상 필요 |
| Pot’s On! 기능별 스크린샷 | 다운로드하지 못한 ZIP에는 13개가 있었다고 대화에 기록. 현재 Notion에는 대표 게임 이미지와 SVG 7개만 존재 | 확보한 대표 화면과 기술 설명·구조도 사용. 없는 스크린샷은 대체 생성하지 않음 |
| Pot’s On! 저장·복구, 로그, 툴팁·시너지, 전투 통계, 번역 도구, 도전과제 실제 화면 | 현재 원본에서 별도 이미지 미확보 | 기능 구현 설명과 실제 화면을 혼동하지 않도록 구분 |
| Parrycing2 주행·드리프트·패링 화면 | 원본은 타이틀 화면만 제공 | 제공 이미지 그대로 사용. 주행 장면은 추가 자료 항목 |
| 서브 프로젝트의 기능별 확대 화면 | 대표 이미지/GIF만 확보 | 확보 자료만 사용 |

21개 Notion 파일 참조가 중복 원본을 포함하고 있어 실제 고유 원본 파일은 14개입니다. 여기에 GIF 정지 프레임 4개와 제공 PDF에서 추출한 Parrycing 플레이 이미지 1개를 추가해 미디어 폴더에 19개 파일을 보관했습니다.

## 출처와 기여 범위

Parrycing, One Lives, Parrycing2의 기존 저장소 README에는 이미지·GIF·영상 링크가 없었습니다. 이후 제공된 PDF에서 Parrycing 플레이 이미지를 확보했습니다. 게임 소스코드는 재분석하지 않았습니다. One Lives와 Parrycing2의 GIF는 여전히 미확보 상태입니다.

사용자 설명에 따라 Parrycing은 개인별로 제작한 게임의 재미 요소를 골라 조합한 팀 프로젝트로 소개했습니다. PDF 마지막 장의 다른 게임을 Parrycing이나 개인 포트폴리오 프로젝트의 플레이 화면으로 사용하지 않았습니다.

이미지·GIF에는 팀 전체의 결과물이 포함됩니다. 개인 구현을 입증하는 자료와 동일시하지 않고 상세 페이지의 기여 구분·코드 근거와 함께 제시했습니다. 임시 서명 다운로드 URL은 사이트에 포함하지 않았습니다.
