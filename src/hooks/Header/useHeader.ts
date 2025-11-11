
interface HeaderLinks {
    id: string
    name: string
    link: string
}

interface useHeaderProps {
    data: HeaderLinks[]
    isLoading: boolean
    error: boolean
}

const header_data = [{
    id: '1',
    link: '/blogs',
    name: 'Blogs'
},{
    id: '2',
    link: '/work-life',
    name: 'Work Life'
},{
    id: '3',
    link: '/photography',
    name: 'Photography'
},{
    id: '4',
    link: '/contact',
    name: 'Contact'
}];

const useHeader = () : useHeaderProps => {

    return {
        error: false,
        isLoading: false,
        data: header_data
    }
}

export default useHeader;
