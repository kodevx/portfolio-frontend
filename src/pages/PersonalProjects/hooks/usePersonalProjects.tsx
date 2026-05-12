import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleFetchPersonalProjects } from '../restapiiii/personalProjectsRestApi';

import type { ProjectType } from '../types/personalProjectsType';

const usePersonalProjects = () => {

    const [projectsList, setProjectsList] = React.useState<ProjectType[] | void>();

    const { 
        data,      
        isLoading,
        // error: personalProjectsError
    } = useQuery({
        queryKey: ['personal-projects'],
        queryFn: () => handleFetchPersonalProjects()
    });

    useEffect(() => {
        setProjectsList(data);
    }, [data]);

    return {
        isLoading,
        projectsList
    }
}

export default usePersonalProjects;
