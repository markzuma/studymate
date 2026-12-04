// PERIAK SESSION PRIVACY V1
// Clear private session caches without deleting student progress.
export function clearSessionPrivacy(userId) {
  const navigationKeys = [
    'periak_view_v7',
    'periak_account_view_v7',
    'periak_mobile_nav_intent'
  ]

  for (const key of navigationKeys) {
    try {
      window.sessionStorage.removeItem(key)
    } catch {
      // Storage may be unavailable.
    }
  }

  if (!userId) return

  const privateKeys = [
    `periak_offline_library_v1_${userId}`,
    `periak_last_activity_${userId}`
  ]

  for (const key of privateKeys) {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Storage may be unavailable.
    }
  }
}
