import type {GoogleCredentialResponse} from "../types/interface.ts";

export const initGoogle = (
    handleGoogleResponse: (response: GoogleCredentialResponse) => void) => {
    if (window.google) {
        window.google.accounts.id.initialize({
            client_id: "925769935686-68ss7k22sp38uh03henv8tp3vf48ugmd.apps.googleusercontent.com",
            callback: handleGoogleResponse,
        });
    }
};
