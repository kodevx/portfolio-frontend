export interface ProjectType {
    id: number
    name: string
    description: string
    thumbnail: string
    link: string
    position: number
}
export interface RolesType {
    id: string | number,
    designation: string
}

export interface JobRolesTypes {
    roles: RolesType[]
}
