import React from 'react';

import useWorkLife from './hooks/useWorkLife';
import WorkTimeline from './components/WorkTimeline';
import LoadingPage from '../../components/common/LoadingPage';

const WorkLifePage = () => {

    const { 
        data,
        error,
        isLoading
    } = useWorkLife();

    if(isLoading && !data) {
        return (
            <LoadingPage />
        );         
    }

    return (
        <React.Fragment>
            <WorkTimeline data={data} />
        </React.Fragment>
    )
}

export default WorkLifePage;
