import React from 'react';

import useWorkLife from './hooks/useWorkLife';
import WorkTimeline from './components/WorkTimeline';

const WorkLifePage = () => {

    const { 
        data,
        error,
        isLoading
    } = useWorkLife();

    if(isLoading && !data) {
        return 'Loading...';         // TODO: Add Loading Shimmer
    }

    return (
        <React.Fragment>
            <WorkTimeline data={data} />
        </React.Fragment>
    )
}

export default WorkLifePage;
