import type { CategoryType } from "../../../components/common/Categories/types/categories"
export interface Blogs {
    id: number
    date: string 
    title: string
    image_url?: string
    html_content: string
    category: CategoryType
    author: string
    short_description: string
}
export interface Category {
    id: number
    name: string
    color: string
}
export interface BlogsListing {
    categories: Category[] | null
    blogs: Blogs[] | null
}
export interface FeaturedBlogType {
    data: Blogs
}
export interface useBlogsListingType {
    isError: boolean
    isLoading: boolean
    blogs: Blogs[] | null
    activeCategoryId: number
    categories: Category[] | null
    handleCategoryId: (id: number) => void
}

export interface BlogTimelineType {
    blogs: Blogs[] | null
    activeCategoryId: number
    categories: Category[] | null
    handleCategoryId: (id: number) => void
}
