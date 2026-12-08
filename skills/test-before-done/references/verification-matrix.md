# Edge-Case Verification Matrix

| Change Type | Minimum Edge Cases to Check |
| :--- | :--- |
| **API Endpoint** | Missing/malformed JSON body, `401`/`403` auth failure, upstream timeout |
| **UI Form / Component** | Empty state, loading/disabled double-submit, error banner + retry |
| **DB Query / Migration** | Empty result set, duplicate key conflict, null foreign key |
| **CLI / Script** | Missing file/arg, non-zero exit code, Windows/POSIX path handling |
