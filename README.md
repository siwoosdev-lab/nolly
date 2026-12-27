# nolly

널리(Nolly) 앱들의 공개 안내 사이트. GitHub Pages 로 서비스된다.

App Store Connect·Play Console 은 개인정보처리방침·지원·계정 삭제 페이지를
**로그인 없이 열리는 공개 URL** 로 요구하는데, 앱 소스 저장소는 비공개라
Pages 를 쓸 수 없어 이 저장소를 따로 둔다.

## 구조

```
index.html          앱 목록 (손으로 관리)
gyeongjosa/         경조사관리 — 생성물, 직접 고치지 말 것
toktok/             톡톡피젯 — 손으로 관리 (한국어·영어 한 페이지, lang.js 가 언어 선택)
```

## 톡톡피젯 페이지를 고치려면

`toktok/` 은 생성물이 아니라 직접 고친다. 앱 빌드에 들어가는 공개 URL 은
`https://siwoosdev-lab.github.io/nolly/toktok/privacy.html` · `…/toktok/support.html`
이라 **파일명·폴더명을 바꾸지 말 것** (이미 배포된 앱의 링크가 깨진다).

- 한 페이지에 한국어(`.ko`)·영어(`.en`) 본문이 함께 있다. 한쪽만 고치지 말 것.
  언어는 `?lang=ko|en` → 저장된 선택 → 브라우저 선호 언어 → 영어 순으로 고른다.
- 처리방침 내용은 앱의 실제 데이터 흐름, 앱 안 안내 문구(`privacyInfoBody`, 5개 언어 ARB),
  앱 저장소의 `docs/PRIVACY_DRAFT.md` 와 같아야 한다. 광고·결제·저장 항목이 바뀌면
  세 곳을 함께 고치고 시행일을 올린다.
- 일본어·스페인어·아랍어 페이지는 해당 시장 출시 때 현지 감수를 거쳐 추가한다.

## 경조사관리 페이지를 고치려면

`gyeongjosa/` 아래 HTML 은 **앱 안 문구(`lib/core/l10n/app_strings.dart` 의
`privacyPolicyBody` · `termsOfServiceBody`)에서 생성된다.** 웹만 고치면 앱 안
고지와 갈라지고, 갈라진 고지는 그 자체가 위반이다. 반드시 앱 저장소에서:

```sh
cd <경조사관리 저장소>
python3 tool/build_legal_site.py        # 기본 출력: ../nolly-site/gyeongjosa
cd ../nolly-site && git add -A && git commit && git push
```
