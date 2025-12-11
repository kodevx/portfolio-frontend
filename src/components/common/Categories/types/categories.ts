
export interface CategoryType {
    id: number
    name: string
    color: string
}

export interface CategoriesType {    
    activeCategoryId: number
    categories: CategoryType[]
    handleCategoryId: (id: number) => void
}
