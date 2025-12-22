
const SUCCESS = null;

export const validateTextfield = (value: string): string | null => {
    return value !== null &&
    
    value !== '' ? SUCCESS : 'This field is required.'
}

export const validateImageUrl = (value: string): string | null => {
    const regex = /(http(s?):)([/|.|\w|\s|-])*\.(?:jpg|gif|png|jpeg|webp|svg)/i
    return regex.test(value) ? SUCCESS : 'Enter a valid image URL.';
}
