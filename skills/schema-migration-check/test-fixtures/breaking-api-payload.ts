// VIOLATION: Breaking API response change (renamed userName -> username without deprecation)
export interface UserProfileResponse {
  id: string;
  // Removed: userName: string;
  username: string;
  email: string;
}
