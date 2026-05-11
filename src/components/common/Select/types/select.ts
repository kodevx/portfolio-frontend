
export interface OptionsType {
    id: number | string
    label: string
    value: string | number
}

export interface SelectPropType {
    id?: string | undefined
    name: string
    options: OptionsType[]
    styles: string
    placeholder: string
    onChange: (e: React.ChangeEvent) => void
    onBlur: (e: React.ChangeEvent) => void
}
