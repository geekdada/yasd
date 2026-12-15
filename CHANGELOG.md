## [3.4.1](https://github.com/geekdada/yasd/compare/v3.4.0...v3.4.1) (2026-12-15)


### Bug Fixes

* **version:** fall back to ios rules on tvos ([2925368](https://github.com/geekdada/yasd/commit/2925368e46d31df12925562c1800a4730e4271fd)), closes [#32](https://github.com/geekdada/yasd/issues/32)

# [3.4.0](https://github.com/geekdada/yasd/compare/v3.3.1...v3.4.0) (2026-12-15)


### Bug Fixes

* **home:** fix ip check iframe height and theme ([87c77c8](https://github.com/geekdada/yasd/commit/87c77c8b51243378584ae8e06003d812ff30fe95))
* **home:** tighten event list spacing ([8e6c19e](https://github.com/geekdada/yasd/commit/8e6c19eb2722ecdbcc96b410042507ef85e6438e))
* **home:** use compact uppercase event chips ([71b294f](https://github.com/geekdada/yasd/commit/71b294f07fcbfd5a23b3c81aacfe126b1eb63ba3))
* **layout:** remove 1px side gap in fullscreen ([c99efa8](https://github.com/geekdada/yasd/commit/c99efa8f2d75b94bab41d8fcf3c3093793102d31))
* **policies:** center and shrink latency chips ([f2fb07f](https://github.com/geekdada/yasd/commit/f2fb07f97bdb7c37bc1da10d4fae54dd14b5cf19))
* **profiles:** remove dark black select border ([ffd182c](https://github.com/geekdada/yasd/commit/ffd182c9d0c89a241086aed9a562549969fb0959))
* **theme:** refine dark mode tokens and controls ([d14ce2c](https://github.com/geekdada/yasd/commit/d14ce2cb6c94ea58733261108f72276536a3f38f))
* **ui:** adapt page components for dark mode ([ed09a2e](https://github.com/geekdada/yasd/commit/ed09a2e32addcb5d3518ccd5c1c584ec50b3321f))
* **ui:** autofocus search and filter popovers ([50ba6e1](https://github.com/geekdada/yasd/commit/50ba6e1ba02829f89568bcd30dc6d8c70b1aca5d))
* **ui:** fix theme toggle icon and focus outline ([389c3f1](https://github.com/geekdada/yasd/commit/389c3f1b94df733d1dc0610a94c18e303ab6155c))


### Features

* **data:** add module detail api hook and types ([e035c78](https://github.com/geekdada/yasd/commit/e035c78fb6547c84da63c636445f1012a506b5a3))
* **dns:** add detail dialog for dns cache rows ([d3bf0f4](https://github.com/geekdada/yasd/commit/d3bf0f4e4f0217a980019000862c9c6a820a4e34))
* **home:** add dns delay test row ([01c6939](https://github.com/geekdada/yasd/commit/01c6939212078bc6df7a52769ede5261d61ed852))
* **home:** seed speed chart from traffic/speed ([7a7af8d](https://github.com/geekdada/yasd/commit/7a7af8d219ce4f30f1d11adc856b021d1f86312e))
* **modules:** show metadata and detail dialog ([393cb13](https://github.com/geekdada/yasd/commit/393cb13618a3dd5413bc913a2f51ddc5ac5eabf0))

## [3.3.1](https://github.com/geekdada/yasd/compare/v3.3.0...v3.3.1) (2026-10-11)


### Features

* **home:** hide the ip check panel in surge builds ([5e0078b](https://github.com/geekdada/yasd/commit/5e0078bd9f234df3468cc15a90bc509e11a42e15))

# [3.3.0](https://github.com/geekdada/yasd/compare/v3.2.0...v3.3.0) (2026-10-11)


### Bug Fixes

* **ui:** align data group titles with their cells ([0781986](https://github.com/geekdada/yasd/commit/0781986a05a860ae8c29e7463e3dc6c6a70038ae))


### Features

* **data:** add external resources api hooks ([776de63](https://github.com/geekdada/yasd/commit/776de637c7cc7e21260e4dcbcda5a01332026d65))
* **data:** add geoip api hooks ([c579b55](https://github.com/geekdada/yasd/commit/c579b55dcfd54c4a351a76e5c559d8548a4845a0))
* **dns:** show geoip details for dns and requests ([4645588](https://github.com/geekdada/yasd/commit/464558805896002e802df3b74675363d690e5a23))
* enhance component configuration and update dependencies ([8bb3274](https://github.com/geekdada/yasd/commit/8bb3274b5a1e8b4ef648026da73ebd9f545bb399))
* **external-resources:** add External Resources page and related components ([fd82253](https://github.com/geekdada/yasd/commit/fd8225358de8485c73fd0de54314c7397d327082))
* **home:** add an ip check panel under outbound mode ([1b285e9](https://github.com/geekdada/yasd/commit/1b285e9cd1e8b0b71d9f5a1f0a535f7d3712a03b))
* **ui:** add arc accordion component ([f17dcb7](https://github.com/geekdada/yasd/commit/f17dcb7a5f6dbf67ab6de20273aeccb08067b8a3))


### Performance Improvements

* **requests:** poll the request list less often ([a741166](https://github.com/geekdada/yasd/commit/a741166da02c46a3cb9f59fde6c6d8c52e54a4c3))

# [3.2.0](https://github.com/geekdada/yasd/compare/v3.1.0...v3.2.0) (2026-09-22)


### Features

* **policies:** add outbound mode and global policy selection ([f7028d9](https://github.com/geekdada/yasd/commit/f7028d94c835bd88c15c7656072ddf1e2407b3ee))

# [3.1.0](https://github.com/geekdada/yasd/compare/v3.0.4...v3.1.0) (2026-06-23)


### Bug Fixes

* align virtualized policy breakpoints ([729c521](https://github.com/geekdada/yasd/commit/729c521070ba5b50eb1422d9a2c6ee573aeb3fa7))
* virtualize large policy groups ([b2c2c03](https://github.com/geekdada/yasd/commit/b2c2c03436086bdc414d878cc71f42eb38646c44))

## [3.0.4](https://github.com/geekdada/yasd/compare/v3.0.3...v3.0.4) (2026-04-12)


### Features

* **toast:** migrate from react-hot-toast to sonner ([45f0bf8](https://github.com/geekdada/yasd/commit/45f0bf88a376966743e1a0d19d99206e34ebc09b))

## [3.0.3](https://github.com/geekdada/yasd/compare/v3.0.2...v3.0.3) (2026-04-01)

## [3.0.2](https://github.com/geekdada/yasd/compare/v3.0.1...v3.0.2) (2026-03-28)

## [3.0.1](https://github.com/geekdada/yasd/compare/v3.0.0...v3.0.1) (2026-03-28)

# [3.0.0](https://github.com/geekdada/yasd/compare/v2.1.2...v3.0.0) (2026-03-28)


### Bug Fixes

* correct padding direction from margin-right to padding-right ([a28c1fe](https://github.com/geekdada/yasd/commit/a28c1fe764e7812e9e676ed668a47014c5a56b71))
* improve component positioning and styling ([8540d4d](https://github.com/geekdada/yasd/commit/8540d4da08bba6874510ea727774b49b8c6ed20b))
* improve RequestModal layout with proper flex sizing ([81f5741](https://github.com/geekdada/yasd/commit/81f574195479d8c857a82bd823214866eda70a41))
* increase delay duration for system proxy and enhanced mode updates ([31fa410](https://github.com/geekdada/yasd/commit/31fa410aca0868293ea1e8d28757533cadb51232))
* prevent html scrollbar in split view layout ([14936d9](https://github.com/geekdada/yasd/commit/14936d9cb7ae0972886fcd888d8e3908fa7e7241))
* resolve i18n translations not loading in non-English locales ([b305fce](https://github.com/geekdada/yasd/commit/b305fce7742ad45df0aefe74a4a620eaf21d3ca7))
* scroll to correct container in policies split view ([f0468eb](https://github.com/geekdada/yasd/commit/f0468eb8fa37c3ad85799365439fca89d649e214))
* use pnpm exec instead of vp dlx for shadcn cli ([310e251](https://github.com/geekdada/yasd/commit/310e251d6491efd2318a5a08ce05f00b4173d51e))


### Features

* add cache-control headers and increase ProfileCell timeout ([a2a92be](https://github.com/geekdada/yasd/commit/a2a92becfc6afb7f945f8914c3fc699e0ad10386))
* add search functionality to DNS page ([cf3076b](https://github.com/geekdada/yasd/commit/cf3076bfeb4dd1636bc9bc5888bb7468fdd5682a))
* add SplitViewLayout component for responsive multi-column layout ([113e0a8](https://github.com/geekdada/yasd/commit/113e0a85e0ce443857807b4dbb624804771e2f74))
* add window focus tracking to pause traffic updates when unfocused ([7429f1b](https://github.com/geekdada/yasd/commit/7429f1b2e50872dbe3104dbc6baa47a056762ef6))
* improve error boundary with better error handling and UI ([652feea](https://github.com/geekdada/yasd/commit/652feeae6886569a9c920fa64bd026b32517e894))

## [2.1.2](https://github.com/geekdada/yasd/compare/v2.1.1...v2.1.2) (2024-12-07)


### Features

* Improve device settings modal ([61c6548](https://github.com/geekdada/yasd/commit/61c6548783e61c405d9526a096e94305c8e27c00))

## [2.1.1](https://github.com/geekdada/yasd/compare/v2.1.0...v2.1.1) (2024-11-30)


### Bug Fixes

* Render issue on traffic update ([189a099](https://github.com/geekdada/yasd/commit/189a09950f7327a8a6f700c0d18010433d8900c3))

# [2.1.0](https://github.com/geekdada/yasd/compare/v2.0.12...v2.1.0) (2024-11-25)


### Features

* Add argument support in evaluating scripts ([03330fd](https://github.com/geekdada/yasd/commit/03330fd4e06136de644eafda1b31cbcd93a864c5))

## [2.0.12](https://github.com/geekdada/yasd/compare/v2.0.11...v2.0.12) (2024-10-06)


### Features

* Device name should be optional ([fbbf3a9](https://github.com/geekdada/yasd/commit/fbbf3a90c24e982532f3db5b0ca24a813706c1fc))

## [2.0.11](https://github.com/geekdada/yasd/compare/v2.0.10...v2.0.11) (2024-10-03)


### Features

* Optimize UI ([0f9df73](https://github.com/geekdada/yasd/commit/0f9df73cae66ca084dc4cc40c102d028d2bff79b))

## [2.0.10](https://github.com/geekdada/yasd/compare/v2.0.9...v2.0.10) (2024-09-29)


### Features

* Optimize dialogs ([f955684](https://github.com/geekdada/yasd/commit/f9556848b3105d729b0dd986fde94116bdbf2ad7))
* Optimize UI ([9bd8919](https://github.com/geekdada/yasd/commit/9bd89198e66b85a060b6a780a2d6379369dd317e))

## [2.0.9](https://github.com/geekdada/yasd/compare/v2.0.8...v2.0.9) (2024-09-24)


### Bug Fixes

* Surge for tvOS not able to initiate speed test ([297037f](https://github.com/geekdada/yasd/commit/297037ffbc377e0c02fe4e95029e5c5929903097))

## [2.0.8](https://github.com/geekdada/yasd/compare/v2.0.7...v2.0.8) (2024-09-21)


### Bug Fixes

* fix [#23](https://github.com/geekdada/yasd/issues/23) ([6e3084e](https://github.com/geekdada/yasd/commit/6e3084e4caccc1c4056318a610c380409498ecab))

## [2.0.7](https://github.com/geekdada/yasd/compare/v2.0.6...v2.0.7) (2024-09-21)

## [2.0.6](https://github.com/geekdada/yasd/compare/v2.0.5...v2.0.6) (2024-09-08)


### Bug Fixes

* minor ui issues ([1661bf5](https://github.com/geekdada/yasd/commit/1661bf50404624a13caca125483022a811001456))

## [2.0.5](https://github.com/geekdada/yasd/compare/v2.0.4...v2.0.5) (2024-05-21)


### Bug Fixes

* fix ip string isn't pure ([f64cd79](https://github.com/geekdada/yasd/commit/f64cd796b1c44fc24d5c456b1f40b6b32dc651df))


### Features

* memo pure IP string ([8d316a7](https://github.com/geekdada/yasd/commit/8d316a7de0875812c92fc7a2ce169b32ffd8fd3a))

## [2.0.4](https://github.com/geekdada/yasd/compare/v2.0.3...v2.0.4) (2023-09-20)


### Bug Fixes

* logic in determining if the environment is in production ([4635a48](https://github.com/geekdada/yasd/commit/4635a48bcb8e619b89901f1937fbeea4755976ef))

## [2.0.3](https://github.com/geekdada/yasd/compare/v2.0.2...v2.0.3) (2023-09-19)


### Bug Fixes

* https://community.nssurge.com/d/2037-nginx-web-dashboard-v201 ([745dbd9](https://github.com/geekdada/yasd/commit/745dbd9491a078dc0b9c19d4925fed691ae2be85))

## [2.0.2](https://github.com/geekdada/yasd/compare/v2.0.1...v2.0.2) (2023-09-02)


### Features

* improve speed style ([afc8bb0](https://github.com/geekdada/yasd/commit/afc8bb0aa264f6c926aa0e64721c7b0866f79355))

## [2.0.1](https://github.com/geekdada/yasd/compare/v2.0.0...v2.0.1) (2023-08-30)

# [2.0.0](https://github.com/geekdada/yasd/compare/v2.0.0-beta.10...v2.0.0) (2023-08-29)


### Bug Fixes

* known bugs ([d33a12d](https://github.com/geekdada/yasd/commit/d33a12dc37dd8448ed2d02bca46e6ed2f3c49aec))

# [2.0.0-beta.10](https://github.com/geekdada/yasd/compare/v2.0.0-beta.9...v2.0.0-beta.10) (2023-08-28)


### Features

* validate profiles ([e0a2bcb](https://github.com/geekdada/yasd/commit/e0a2bcb75c1cfcc478977dac072e426991aa9fd6))

# [2.0.0-beta.9](https://github.com/geekdada/yasd/compare/v2.0.0-beta.8...v2.0.0-beta.9) (2023-08-27)


### Features

* manage profiles ([d035462](https://github.com/geekdada/yasd/commit/d0354627de285e1aa5d915b5f0e394396d935fed))

# [2.0.0-beta.8](https://github.com/geekdada/yasd/compare/v2.0.0-beta.7...v2.0.0-beta.8) (2023-08-24)


### Bug Fixes

* known bugs ([5ff78f7](https://github.com/geekdada/yasd/commit/5ff78f7b8e718b895110581ee66cb4ec34bf6466))


### Features

* safe area handling ([c367084](https://github.com/geekdada/yasd/commit/c3670847469da77c24bc7a69a3401330a65ce9ab))

# [2.0.0-beta.7](https://github.com/geekdada/yasd/compare/v2.0.0-beta.6...v2.0.0-beta.7) (2023-08-23)


### Features

* add sorting to request list ([a3bf7ea](https://github.com/geekdada/yasd/commit/a3bf7ead40d9177f7d0479597ec0e7c940bc6b97))

# [2.0.0-beta.6](https://github.com/geekdada/yasd/compare/v2.0.0-beta.5...v2.0.0-beta.6) (2023-08-17)


### Features

* improve ui ([b5b8b83](https://github.com/geekdada/yasd/commit/b5b8b83a42d394b9c52fbeda5ddafe15ca908516))

# [2.0.0-beta.5](https://github.com/geekdada/yasd/compare/v2.0.0-beta.4...v2.0.0-beta.5) (2023-08-16)


### Features

* address feedback ([4dea7a7](https://github.com/geekdada/yasd/commit/4dea7a731c9918c3fe2069296ac65d380082f2f2))

# [2.0.0-beta.4](https://github.com/geekdada/yasd/compare/v2.0.0-beta.3...v2.0.0-beta.4) (2023-08-15)


### Bug Fixes

* navigate to home when run on surge build ([8aad576](https://github.com/geekdada/yasd/commit/8aad576e0912e4bebcb2ff413aa91305fa2b9e6d))
* remove unused dep ([b7b05ef](https://github.com/geekdada/yasd/commit/b7b05efc78ed9fae4d59323e3259d6e477779e65))

# [2.0.0-beta.3](https://github.com/geekdada/yasd/compare/v2.0.0-beta.2...v2.0.0-beta.3) (2023-08-15)


### Bug Fixes

* platform property ([8531464](https://github.com/geekdada/yasd/commit/8531464f8a2d38b8e5988bb9ddf93bb649caf5a5))
* profile loading incorrectly ([9276ecb](https://github.com/geekdada/yasd/commit/9276ecbd738044bfe294dd06ab4ad7713f5c40ad))


### Features

* add a dialog to install certificate ([91ce682](https://github.com/geekdada/yasd/commit/91ce682c1a42b4186f3b566e589f79f0df0b63ca))

# [2.0.0-beta.2](https://github.com/geekdada/yasd/compare/v2.0.0-beta.1...v2.0.0-beta.2) (2023-08-14)


### Bug Fixes

* height issue ([b579a3f](https://github.com/geekdada/yasd/commit/b579a3faa678cee17f47a56929066d5f840bc07c))

# [2.0.0-beta.1](https://github.com/geekdada/yasd/compare/v2.0.0-beta.0...v2.0.0-beta.1) (2023-08-14)


### Features

* address feedback issue ([1e4cfc0](https://github.com/geekdada/yasd/commit/1e4cfc0df9cc788b7bb1b1554760718581ddf161))
* improve style ([fe00f55](https://github.com/geekdada/yasd/commit/fe00f55faf74bea9b89faab44602065ca1888ac0))

# [2.0.0-beta.0](https://github.com/geekdada/yasd/compare/v1.1.2...v2.0.0-beta.0) (2023-08-13)


### Bug Fixes

* eslint issues ([89f0cf3](https://github.com/geekdada/yasd/commit/89f0cf300e5a9146cae86548933e1bb6bf99f981))
* theme color ([2a489e8](https://github.com/geekdada/yasd/commit/2a489e80fe33408f6d8052afb93248a2297b0d69))
* upgrade issues ([6eb6edf](https://github.com/geekdada/yasd/commit/6eb6edfcc459d1c4ed7000d848330f3affff9ede))


### Features

* clear traffic and profile on landing page ([8ca3f51](https://github.com/geekdada/yasd/commit/8ca3f5135aec6a81e0e517e8375ee8fc0a7cb99e))
* give the home page a new look ([7482975](https://github.com/geekdada/yasd/commit/74829758d45c755d7569afda40d1bbcced6b4354))
* give the policies page a new look ([830fa0e](https://github.com/geekdada/yasd/commit/830fa0ed11fff2e47b54c94f48ba8286818645ed))
* improve history and profile management ([032fa5d](https://github.com/geekdada/yasd/commit/032fa5d50ae915d715023c566c56278964720506))
* improve landing page ([5a6c438](https://github.com/geekdada/yasd/commit/5a6c438f0af096d05f854e7285f740dc2eaf6dad))
* improve style ([72c9ee2](https://github.com/geekdada/yasd/commit/72c9ee2188000ad25a8eae3f749a9b7763a1befb))
* improve the requests page ([e7cab51](https://github.com/geekdada/yasd/commit/e7cab514416be661d745d28723f72102742c5e89))
* improve ui ([a88bf49](https://github.com/geekdada/yasd/commit/a88bf49e43b60d9aefad98ac13b786d9bdb95569))
* improve ui ([2f79a4c](https://github.com/geekdada/yasd/commit/2f79a4c106e6df1f2a8269a1d08f53d3afc4cd98))
* improve ui ([06a7e00](https://github.com/geekdada/yasd/commit/06a7e00b04e9b5321807460b3338bd68b9713be6))
* include sashimi ([f2f3ded](https://github.com/geekdada/yasd/commit/f2f3dedff161bd7af08055622101b29add1a0b44))
* use traffic context to store traffic related data ([ed833c0](https://github.com/geekdada/yasd/commit/ed833c0caa97ed092882c5d7a57c4a45f165747f))

## [1.1.2](https://github.com/geekdada/yasd/compare/v1.1.1...v1.1.2) (2021-11-03)


### Bug Fixes

* bugfix ([a3ba485](https://github.com/geekdada/yasd/commit/a3ba48567e967c735619ec75c9029a2b7dd6534b))


### Features

* allow force refresh the page in index page ([125b74d](https://github.com/geekdada/yasd/commit/125b74daea327d1c7e7850667022fb9c005a3b02))
* remember the language choice ([7d48e43](https://github.com/geekdada/yasd/commit/7d48e434667a0a3766cd9d727dd10f2559262497))
* update translations ([86ed610](https://github.com/geekdada/yasd/commit/86ed610ad8732e442a627d7c114e4543f9c4c6ea))

## [1.1.1](https://github.com/geekdada/yasd/compare/v1.1.0...v1.1.1) (2021-11-02)


### Bug Fixes

* version in local storage isn't up-to-date ([1a3e401](https://github.com/geekdada/yasd/commit/1a3e40153fe3704d36ae316e23754286ef275976))

# [1.1.0](https://github.com/geekdada/yasd/compare/v1.0.3...v1.1.0) (2021-11-02)


### Features

* support new benchmark api ([a23006a](https://github.com/geekdada/yasd/commit/a23006a4cc8c4f503be405a3d0bb3367790ee7f7))

## [1.0.3](https://github.com/geekdada/yasd/compare/v1.0.2...v1.0.3) (2021-07-01)


### Bug Fixes

* speed test latency ([0144992](https://github.com/geekdada/yasd/commit/01449929cb2a47bad6f407db389552a96ddbabd0))


### Features

* use toggle ([b718e6b](https://github.com/geekdada/yasd/commit/b718e6b610addf4e9732f831717d38c8fe20012e))

## [1.0.2](https://github.com/geekdada/yasd/compare/v1.0.1...v1.0.2) (2021-06-25)


### Bug Fixes

* wrong viewport position when history goes forward or backward ([872151a](https://github.com/geekdada/yasd/commit/872151a6cd6cbd44a77991513372f37fb51efe91))

## [1.0.1](https://github.com/geekdada/yasd/compare/v1.0.0...v1.0.1) (2021-06-21)


### Bug Fixes

* modals sometimes not close after the route changes ([f5f6595](https://github.com/geekdada/yasd/commit/f5f65958463360310d743eb1797edc4977c099f5))

# [1.0.0](https://github.com/geekdada/yasd/compare/v0.8.0...v1.0.0) (2021-06-20)


### Bug Fixes

* add more options when the network is failing ([7238b78](https://github.com/geekdada/yasd/commit/7238b785845434e9435cca73ad3ea21409008158))
* bugfix ([90aa9d5](https://github.com/geekdada/yasd/commit/90aa9d5a4e5827647e4678c6ed33f6ed27e6d7f4))
* bugfix ([f7a6f03](https://github.com/geekdada/yasd/commit/f7a6f03ff3ab3a36e077a703f523c50d4cabfd4c))
* bugfix ([4b2b2eb](https://github.com/geekdada/yasd/commit/4b2b2eb141ba3030b9f0c495fe4d7c51d1593502))
* bugfix ([a8f8ed0](https://github.com/geekdada/yasd/commit/a8f8ed075b44387f61f989d846507f5e12d33fb8))
* bugs ([11a4f91](https://github.com/geekdada/yasd/commit/11a4f9101758bad4890585b80d76311b70475d06))
* change spacing of language chooser ([30471e0](https://github.com/geekdada/yasd/commit/30471e037a14ab7f20ef25f52574e8db0caa9ac0))
* eslint error ([ad95f18](https://github.com/geekdada/yasd/commit/ad95f180a1222072804aeb871fd5f9c5eec174d8))
* profile store ([d941a94](https://github.com/geekdada/yasd/commit/d941a945b256de4abfba670410fcb12a8d83abe9))
* translations ([b1c56dc](https://github.com/geekdada/yasd/commit/b1c56dcee1c2d8dc917c14860cb32e45ad9b9f80))
* typo ([597942e](https://github.com/geekdada/yasd/commit/597942e99ea7cc32d24ae93c07879b596ba94617))
* 未初始化成功时不请求API ([4456b3d](https://github.com/geekdada/yasd/commit/4456b3d183535fc68ca9b480471007ad80807bf5))


### Features

* add i18n support ([0502009](https://github.com/geekdada/yasd/commit/05020094bec566eedd612f6629ff277a09ac778c))
* add missing translations for request status ([c713f01](https://github.com/geekdada/yasd/commit/c713f01dabf0116e3f1407d0cac15bcc6aa0c302))
* add new translation ([f83052c](https://github.com/geekdada/yasd/commit/f83052c5424ab60bac1047a039e524ad6a31dc4a))
* device management ([070aee1](https://github.com/geekdada/yasd/commit/070aee1a8eaa21da67fadfd8eb5fb8058b5d8b8b))
* surge 环境落地页自动登录 ([2e3cbcc](https://github.com/geekdada/yasd/commit/2e3cbcc99c4a7d80d48c2628e2eb2b8bc3c25986))
* use black texts over white background status bar ([25ce672](https://github.com/geekdada/yasd/commit/25ce67254730f2b531a0c854736742e3b672c793))
* 修改界面 ([fd155c4](https://github.com/geekdada/yasd/commit/fd155c4262df6b735f2366ccf69341625abbc784))
* 去除所有站外引用 ([278e333](https://github.com/geekdada/yasd/commit/278e3334ceb48d983569109b5c5eeb8621942e4a)), closes [#6](https://github.com/geekdada/yasd/issues/6)
* 在 Surge 环境下隐藏广告 ([8c8df4c](https://github.com/geekdada/yasd/commit/8c8df4c4a8909be8e1bff21b3d6ec051e27167f2))
* 完善设备管理选项 ([61ef327](https://github.com/geekdada/yasd/commit/61ef3279833f15ece96687a476ae358b052fbbaf))
* 支持两种场景的登入流程 ([0afad09](https://github.com/geekdada/yasd/commit/0afad09afd8a6c3033aa2b624570493ef82ebb22))
* 登出按钮 ([04b5118](https://github.com/geekdada/yasd/commit/04b51187e616bece093402f86f9b4f1f36ac305f))

# [0.8.0](https://github.com/geekdada/yasd/compare/v0.7.5...v0.8.0) (2021-03-29)


### Bug Fixes

* ui errors ([6af447e](https://github.com/geekdada/yasd/commit/6af447efcc40b002b1147208438bb03eacb3b851))


### Features

* allow using https api ([0947305](https://github.com/geekdada/yasd/commit/09473051a4593fdb3dd4b2dea655935b7a331fcf))

## [0.7.5](https://github.com/geekdada/yasd/compare/v0.7.4...v0.7.5) (2021-01-18)


### Features

* use seperate emotion instance ([d67db20](https://github.com/geekdada/yasd/commit/d67db20d7dc3ed44e3ccabe54563c10984a63e05))

## [0.7.4](https://github.com/geekdada/yasd/compare/v0.7.3...v0.7.4) (2021-01-18)


### Bug Fixes

* package.json & yarn.lock to reduce vulnerabilities ([a09ac6f](https://github.com/geekdada/yasd/commit/a09ac6fac52d57db8beaecc7cff258c552698236))
* pageview ([7c4975f](https://github.com/geekdada/yasd/commit/7c4975fad4626232b5ccedad1dea47180c034e16))
* props type ([c4b0aef](https://github.com/geekdada/yasd/commit/c4b0aef49b6b8f03d2ee6eb5f2d154a9c34e5a1a))

## [0.7.3](https://github.com/geekdada/yasd/compare/v0.7.2...v0.7.3) (2020-11-12)


### Bug Fixes

* bugfix ([f129276](https://github.com/geekdada/yasd/commit/f129276ce8bd4363ccdb0acc1049efb3ed9db33d))

## [0.7.2](https://github.com/geekdada/yasd/compare/v0.7.1...v0.7.2) (2020-11-06)


### Features

* show traffic in list view ([b6d724d](https://github.com/geekdada/yasd/commit/b6d724d2768a016a7c9c15d97676aa0ec8d6b8e4))

## [0.7.1](https://github.com/geekdada/yasd/compare/v0.7.0...v0.7.1) (2020-11-05)


### Bug Fixes

* wrong time span ([c03468d](https://github.com/geekdada/yasd/commit/c03468d2c3da66b4b687cd60cdd4c66d02606275))


### Features

* speed up refresh rate on macos ([0ea2dea](https://github.com/geekdada/yasd/commit/0ea2dea15fdc63ad2d2ce1ff1107c3fe5d76fdf0))
* support inspecting active requests ([de2cef0](https://github.com/geekdada/yasd/commit/de2cef038f047a50b187bd134a3fde9f6ef1cba6))

# [0.7.0](https://github.com/geekdada/yasd/compare/v0.6.7...v0.7.0) (2020-11-03)


### Bug Fixes

* package.json, yarn.lock & .snyk to reduce vulnerabilities ([d127eed](https://github.com/geekdada/yasd/commit/d127eedf8c9279dce4f8ff799864549a1ad08c76))


### Features

* inspect DNS and profile ([7336cb0](https://github.com/geekdada/yasd/commit/7336cb0b38d8608e038eb5bd3911bf35dd8706b8))

## [0.6.7](https://github.com/geekdada/yasd/compare/v0.6.6...v0.6.7) (2020-10-30)


### Bug Fixes

* splice chart unused data ([958f203](https://github.com/geekdada/yasd/commit/958f2038ba21a57d4cbd4e034c8a0b82dfc56ce4))
* style ([cb39285](https://github.com/geekdada/yasd/commit/cb39285b4f3a64df812c957e92f8cf58f24bbbe8))


### Features

* show tcp stat ([84ad28d](https://github.com/geekdada/yasd/commit/84ad28dad06c0824e75f5fc4f3c6a2eaa0b73e2b))

## [0.6.6](https://github.com/geekdada/yasd/compare/v0.6.5...v0.6.6) (2020-10-30)


### Bug Fixes

* offline ads ([8b48d9e](https://github.com/geekdada/yasd/commit/8b48d9e30f5d6907d9f92441ef47024891030578))
* offline polyfill ([52edd35](https://github.com/geekdada/yasd/commit/52edd35204124fbce9a4ab6ecd45b4897e705123))
* requests will mutate in-place ([650c8f7](https://github.com/geekdada/yasd/commit/650c8f70afd95e74b0454879379f8031741c7447))

## [0.6.5](https://github.com/geekdada/yasd/compare/v0.6.4...v0.6.5) (2020-10-29)

## [0.6.4](https://github.com/geekdada/yasd/compare/v0.6.3...v0.6.4) (2020-10-29)

## [0.6.3](https://github.com/geekdada/yasd/compare/v0.6.2...v0.6.3) (2020-10-29)

## [0.6.2](https://github.com/geekdada/yasd/compare/v0.6.1...v0.6.2) (2020-10-29)


### Features

* support hash router ([74cf309](https://github.com/geekdada/yasd/commit/74cf30996bb7e436a25bba7a8999f47ba37973a2))

## [0.6.1](https://github.com/geekdada/yasd/compare/v0.6.0...v0.6.1) (2020-10-29)


### Bug Fixes

* pwa ([02dd437](https://github.com/geekdada/yasd/commit/02dd43740a6ddcd986fb010228c10f0351b99559))

# [0.6.0](https://github.com/geekdada/yasd/compare/v0.5.2...v0.6.0) (2020-10-29)


### Features

* enhance styling ([1dcdfd6](https://github.com/geekdada/yasd/commit/1dcdfd61b2d403b568dc317ab863af0b59e030c5))
* support yasd-helper ([7a76ab4](https://github.com/geekdada/yasd/commit/7a76ab4853f070bd43ca6620127e51ab5a20dbdf))

## [0.5.2](https://github.com/geekdada/yasd/compare/v0.5.1...v0.5.2) (2020-10-27)


### Bug Fixes

* style problems with safe area ([67425c5](https://github.com/geekdada/yasd/commit/67425c590ad8cf95f5084560945396507df14cdf))

## [0.5.1](https://github.com/geekdada/yasd/compare/v0.5.0...v0.5.1) (2020-10-27)


### Bug Fixes

* should not assert number ([537e42c](https://github.com/geekdada/yasd/commit/537e42c7bca3894649277fff16fec217c1b7825e))

# [0.5.0](https://github.com/geekdada/yasd/compare/v0.4.2...v0.5.0) (2020-10-27)


### Bug Fixes

* style ([9b903f8](https://github.com/geekdada/yasd/commit/9b903f832a2f758e6a9c4efb549bb34322b7f758))
* style ([5ea60bb](https://github.com/geekdada/yasd/commit/5ea60bb8c910a99c1530f5491c57d910b3783884))


### Features

* double-clicking the title triggers reload ([73e6cdf](https://github.com/geekdada/yasd/commit/73e6cdf82e181013a0cb8d146012c37266ff9253))
* evaluate cron scripts ([7de9f29](https://github.com/geekdada/yasd/commit/7de9f299d69ba0008f5805871a0ec84d7b7b7390))
* evaluate script ([f01865b](https://github.com/geekdada/yasd/commit/f01865b88094020452947f7b769bbe67cbe2d6f7))
* modify style ([d84113a](https://github.com/geekdada/yasd/commit/d84113ae686d61895975f322b02f895b92d6935d))
* new version alert ([deb0c61](https://github.com/geekdada/yasd/commit/deb0c6158727c2d1ca344cfeec55780ce7c4b308))
* optimize new version alert ([270dbec](https://github.com/geekdada/yasd/commit/270dbecdf34cea8292984601b6747c6cde6b60de))

## [0.4.2](https://github.com/geekdada/yasd/compare/v0.4.1...v0.4.2) (2020-10-18)


### Bug Fixes

* chart bugs ([7871c31](https://github.com/geekdada/yasd/commit/7871c3191499dbfd6fd0e0e6367a8e3813c6c2d6))
* faster refresh rate ([8c85d45](https://github.com/geekdada/yasd/commit/8c85d4541a6bad45252dad1c12cbe5e179dc2183))

## [0.4.1](https://github.com/geekdada/yasd/compare/v0.4.0...v0.4.1) (2020-10-17)


### Bug Fixes

* style ([a0fe066](https://github.com/geekdada/yasd/commit/a0fe066b8f68543e8758d745dc0a7a03a8fcec39))

# [0.4.0](https://github.com/geekdada/yasd/compare/v0.3.2...v0.4.0) (2020-10-17)


### Features

* add traffic chart ([180caa3](https://github.com/geekdada/yasd/commit/180caa3c4eb8df1adf1411c3c8f2daf1d31e543b))
* enable refreshWhenOffline ([438ce9e](https://github.com/geekdada/yasd/commit/438ce9e4a7e31aca28353147f03e081f5ac22948))
* 优化体验 ([05746a8](https://github.com/geekdada/yasd/commit/05746a8e3ceb270a230c344106e732fd7f5d0aaf))

## [0.3.2](https://github.com/geekdada/yasd/compare/v0.3.1...v0.3.2) (2020-10-13)


### Bug Fixes

* style bug ([3dda5ab](https://github.com/geekdada/yasd/commit/3dda5ab07222a356481d3508c48a7aee965ecb3e))

## [0.3.1](https://github.com/geekdada/yasd/compare/v0.3.0...v0.3.1) (2020-10-13)


### Features

* add ad component ([014377f](https://github.com/geekdada/yasd/commit/014377f6def6ecf9ced64451723365941eab8be6))

# [0.3.0](https://github.com/geekdada/yasd/compare/v0.2.2...v0.3.0) (2020-10-13)


### Bug Fixes

* style ([d968dd1](https://github.com/geekdada/yasd/commit/d968dd1290a756fe91a62fdbcfa460efba89cdce))
* style ([edf478e](https://github.com/geekdada/yasd/commit/edf478e97ebc575dbe4450914446f2603a575e35))
* user-scalable=no ([3089ef3](https://github.com/geekdada/yasd/commit/3089ef36e268e8b2463426faf8ec34ceef642bc8))


### Features

* add landing info ([2815978](https://github.com/geekdada/yasd/commit/2815978e97404a0d0a326a1ea993019b7b00bf8a))
* add polyfill for smooth scrolling ([e445d5f](https://github.com/geekdada/yasd/commit/e445d5f3af5abd54a26b4150ac733ae346da847e))
* back button ([289aec9](https://github.com/geekdada/yasd/commit/289aec90123c756308f2df4df964e90ad61d1ca4))
* check ip address ([d6e1ee0](https://github.com/geekdada/yasd/commit/d6e1ee08bbdf978ad9b761253da1f8703fa751a3))
* traffic page auto refresh default false ([45260b4](https://github.com/geekdada/yasd/commit/45260b4733a39dfda4c001059d10fc68c6eca9bd))

## [0.2.2](https://github.com/geekdada/yasd/compare/v0.2.1...v0.2.2) (2020-10-07)


### Features

* support killing request ([55f33be](https://github.com/geekdada/yasd/commit/55f33be05a7d9dc8884adadc1cb8b6a0184cf3a1))

## [0.2.1](https://github.com/geekdada/yasd/compare/v0.2.0...v0.2.1) (2020-10-07)


### Bug Fixes

* request modal height ([c68c073](https://github.com/geekdada/yasd/commit/c68c073617121c4601747392f9e8b49a2c5212f1))

# [0.2.0](https://github.com/geekdada/yasd/compare/5a661ab47d95c6b28cc06b2ef5420690010a0674...v0.2.0) (2020-10-07)


### Bug Fixes

* ios touch icons ([b2fcd12](https://github.com/geekdada/yasd/commit/b2fcd1204caa5f71a4be29b6736998a31282822c))
* jest test ([850d1c2](https://github.com/geekdada/yasd/commit/850d1c2886c01f4eac30679ea945f0081fa196a4))
* not to request unsupported apis ([be2ce70](https://github.com/geekdada/yasd/commit/be2ce7053ee2eb17848e3678f09fe7876c3fd08b))
* request item style bug ([0f2af84](https://github.com/geekdada/yasd/commit/0f2af843d0d008027bb8c0d3f467e5de93c501ba))
* style bug ([806e367](https://github.com/geekdada/yasd/commit/806e36722347a76cfcb90902a4722906bfcbbe12))


### Features

* add ga tracking ([04a7ee5](https://github.com/geekdada/yasd/commit/04a7ee55e8f1c6defc0f85a3a5fd8e5dfb9b9e3c))
* add sponsor and github link ([2f15097](https://github.com/geekdada/yasd/commit/2f150973e17125d30b2674cb21e69eb3753aff22))
* clicking menu tile should not triggle toggling ([163c70a](https://github.com/geekdada/yasd/commit/163c70af6d492e5fe54f71c91baca2b6133229aa))
* enhance error indication ([ba4b609](https://github.com/geekdada/yasd/commit/ba4b609ee9386dec7916008bcaa0cbc105d1bb60))
* not use overlay while testing policy ([dc30b16](https://github.com/geekdada/yasd/commit/dc30b16e621f96e0b1aaa2efc55dd07165c916a4))
* policies ([5a661ab](https://github.com/geekdada/yasd/commit/5a661ab47d95c6b28cc06b2ef5420690010a0674))
* polish style ([4f4b730](https://github.com/geekdada/yasd/commit/4f4b730670dc5d9128fef2f88f219488207acf01))
* request detail ([7bc6181](https://github.com/geekdada/yasd/commit/7bc61810cbdfaaf7da3779b51fac032afda64e40))
* requests ([a6cc3ae](https://github.com/geekdada/yasd/commit/a6cc3aed1ea493c3c8191b0fe26927601aed7989))
* should return to / when disconnection happens ([0f3f7ad](https://github.com/geekdada/yasd/commit/0f3f7ad46ce5f12ae606f1e0b2de4678293f4cc9))
* show error message when error occurs ([c3f2eb0](https://github.com/geekdada/yasd/commit/c3f2eb0917446de197e565fee7f4eb9215b91422))
* show version on header ([e7fa22c](https://github.com/geekdada/yasd/commit/e7fa22c49e0db72b44f18038ab1bddf77ba223e1))
* traffic ([855df41](https://github.com/geekdada/yasd/commit/855df415dbea6e702dca49f4847e4ce7e7d3ea73))
* 功能完善 ([b738679](https://github.com/geekdada/yasd/commit/b738679c8b9da0ab08b413fd5b7aa38df32e8e01))
* 完成功能 ([c5f2cdb](https://github.com/geekdada/yasd/commit/c5f2cdb7fe2f906d9929cc64046928d7092e0438))
