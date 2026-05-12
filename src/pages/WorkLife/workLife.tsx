import React from 'react';

import useWorkLife from './hooks/useWorkLife';
import WorkTimeline from './components/WorkTimeline';
import WorkTimelineMobile from './components/WorkTimelineMobile';
import LoadingPage from '../../components/common/LoadingPage';
import { isDesktop } from '../../utils/screenUtils';

const WorkLifePage = () => {

    const { 
        data,
        // error,
        isLoading
    } = useWorkLife();

    if(isLoading && !data) {
        return (
            <LoadingPage />
        );         
    }

    return (
        <React.Fragment>
            {isDesktop ? (
                <WorkTimeline data={data} />
            ) : (
                <WorkTimelineMobile data={data} />
            )}
        </React.Fragment>
    )
}

export default WorkLifePage;
