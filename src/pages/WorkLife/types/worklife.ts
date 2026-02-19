
export interface companyData {
    id: number
    name: string
    location: string
    first_designation: string
    second_designation: string | null
    third_designation: string | null
    start_date: string
    end_date: string
}

export interface useWorkLifeType {
    isLoading: boolean
    data: companyData[] | null
    error: Error | null
}

export interface WorkTimelineType {
    data: companyData[] | null
}