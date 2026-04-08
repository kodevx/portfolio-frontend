export interface Contact {
    id: number,
    emailId: string,
    mobileNumber?: string | null
}

export interface useContactType {
    contactData: Contact | null
    isLoading: boolean
    contactDetailsError: Error | null
}