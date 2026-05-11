import LoadingPage from '../../components/common/LoadingPage';
import useContact from './hooks/useContact';
import ContactTimeline from './components/contactTimeline';

const Contact = () => {

    const { 
        isLoading,
        contactData,
        // contactDetailsError 
    } = useContact();

    console.log("contactData: ",contactData);

    if(isLoading || !contactData) {
        return (
            <LoadingPage />
        )
    }

    return (    
        <ContactTimeline {...contactData} />
    )
}

export default Contact;
