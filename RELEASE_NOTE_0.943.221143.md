## 0.943.221143（2026-12-24、Pickleが修正）
- Chapter 7 Stage 6（7-6「竜墓の最奥・扉の前」`doorCeremonyCheck`）で、`const LN` が未定義のまま `LN('f11', 's6425')` を呼んでおり、カイトが扉の前に立つと `ReferenceError` で進行不能になっていた致命的バグを修正。
- 横断スキャンで見つかった同じ未定義 `LN` 呼び出し（Chapter 6 Stage 3 双星の名乗り `L10799`：`LN('f31', 's6412')` / `LN('f30', 's6413')` / `LN('f26', 's6414')`）にも `const LN` を追加して同時修正。
- `GAME_VERSION` / `BUILD_NO` を `0.943.221143` / `943` に更新。
