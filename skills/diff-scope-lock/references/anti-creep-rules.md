# Anti-Creep Diff Rules

1. **One Intent, One Patch**: Every modified hunk must trace directly back to the user's prompt.
2. **Zero Dependency Drift**: Do not add, remove, or swap npm/pip packages during a bug fix.
3. **Preserve Local Style**: Match the file's existing quotes, semicolons, and indentation—even if your default formatter disagrees.
