import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleFetchPersonalProjects } from '../restapi/personalProjectsRestApi';

import type { PersonalProject } from '../types/personalProjectsType';

const usePersonalProjects = () => {

    const [projectsList, setProjectsList] = React.useState<PersonalProject | void>();

    const { 
        data,      
        loading: isLoading,
        error: personalProjectsError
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
