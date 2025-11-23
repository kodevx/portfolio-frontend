import { useQuery } from '@tanstack/react-query';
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

const useHeader = () : useHeaderProps => {

    // const { 
    //     isPending, 
    //     error: queryError, 
    //     data: queryData 
    // } = useQuery({
    //     queryKey: ['repoData'],
    //     queryFn: () =>
    //         fetch('https://fake-json-api.mock.beeceptor.com/users').then((res) =>
    //             res.json(),
    //         ),
    // });
    
    // console.log("queryData: ",queryData);
    // console.log("isPending: ",isPending);

    return {
        error: false,
        isLoading: false,
        data: header_data
    }
}

export default useHeader;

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
