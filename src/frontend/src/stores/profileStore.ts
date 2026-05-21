import { makeLocalStore } from "@/lib/useLocalStore";

export interface Profile {
  displayName: string;
  photoBase64: string | null;
  createdAt: string;
}

export interface ProfileState {
  profile: Profile;
}

const DEFAULT: ProfileState = {
  profile: {
    displayName: "User",
    photoBase64: null,
    createdAt: new Date().toISOString(),
  },
};

const useProfileStore = makeLocalStore<ProfileState>("rnwf:profile", DEFAULT);
export default useProfileStore;
