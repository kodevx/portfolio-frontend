import type { CategoryType } from "../../../components/common/Categories/types/categories"
export interface Blogs {
    id: number
    date: string 
    title: string
    imageUrl?: string
    category: CategoryType
    author: string
    smallDescription: string
}
export interface Category {
    id: number
    name: string
}
export interface BlogsListing {
    categories: Category[] | null
    blogs: Blogs[] | null
}
export interface FeaturedBlogType {
    data: Blogs
}
export interface useBlogsListingType {
    categories: Category[] | null
    blogs: Blogs[] | null
}
