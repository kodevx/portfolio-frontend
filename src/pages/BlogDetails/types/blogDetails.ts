
export interface BlogDetailsType {
    id: number
}

export interface BlogDetailsTimelineType {
    blogData: {
        short_description: string | undefined
        image_url?: string
        author: string | undefined
        html_content: string | undefined
    }
}
