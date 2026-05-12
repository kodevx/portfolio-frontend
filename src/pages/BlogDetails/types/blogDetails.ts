
export interface BlogDetailsType {
    id: number
}

export interface useBlogDetailsType {
    blogId: number
}

export interface BlogDetailsTimelineType {
    blogData: {
        title: string | undefined
        short_description: string | undefined
        image_url?: string
        author: string | undefined
        html_content: string | undefined
    }
}
