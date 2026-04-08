import LoadingPage from '../../components/common/LoadingPage';
import useContact from './hooks/useContact';
import ContactTimeline from './components/contactTimeline';
import MailIcon from './icons/sendMessage.png';

const Contact = (props) => {

    const { 
        isLoading,
        contactData,
        contactDetailsError 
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
