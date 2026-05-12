import type { Category } from "../../BlogsListing/types/blogsListing"
export interface BlogFormInitialValues {
    title: string
    shortDescription: string
    imageUrl: string
    author: string
    htmlContent: string
    category: string
}

export interface BlogFormType {
    categoryOptions: BlogSelectOptions[],
    handleSubmit: (formValues: BlogDataType) => void,
    initialValues: BlogFormInitialValues,
    handleValidation: (values: BlogDataType) => ValidationType
}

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
    category: Category | undefined
    html_content: string
    date: string
}

export interface BlogSelectOptions {
    id: number
    label: string
    value: number
}
