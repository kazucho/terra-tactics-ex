# Release Note: v0.980.537227

## カスタムBGM読込完了前のデフォルト曲固定を修正（Pickleが修正）

- `initCustomBgm()` の非同期 `IndexedDB` 読込完了 Promise（`_customBgmInitPromise`）を保持するように変更。
- `startBGM(key)` 呼び出し時点でまだ音源が未読込でも、`customBgm.enabled` が有効なら読込完了直後に自動で内蔵BGMを止めてカスタム曲へ切り替えるよう修正。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
