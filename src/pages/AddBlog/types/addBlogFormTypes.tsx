
export interface ValidationType {
    title?: string | null
    shortDescription?: string | null
    imageUrl?: string | null
    author?: string | null
    htmlContent?: string | null
}

export interface BlogDataType {
    title: string
    shortDescription: string
    imageUrl: string
    author: string
    category: string
    htmlContent: string
}

export interface BlogApiDataType {
    title: string
    short_description: string
    image_url: string
    author: string
    category: number
    html_content: string
    date: string
}

export interface BlogSelectOptions {
    id: number
    label: string
    value: number
}
