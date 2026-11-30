/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_WEB3FORMS_ACCESS_KEY: string
    /** Cal.com / Calendly URL for international Week 0 calls. */
    readonly VITE_BOOKING_URL: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
