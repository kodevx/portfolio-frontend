import LoadingPage from '../../components/common/LoadingPage';
import useContact from './hooks/useContact';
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
        <div className='font-gotham flex justify-center items-center flex-col h-screen'>
            <div className='text-7xl tracking-widest flex flex-col md:flex-row md:justify-between items-center'>
                <div className={'md:mr-2'}>CONTACT</div> 
                <div>Rohith</div>
            </div>
            <div className='mt-30 text-xl font-louis'>Well, since you're here let's get in touch! ✌🏼</div>
            <img src={MailIcon} className={'w-40 h-40 mt-20 mb'} alt={'mail-icon'} />
            <a href={'mailto:rohithnair2910@gmail.com'} className={'font-louis mt-7 text-lg hover:transition delay-50 duration-300 ease-out hover:scale-150 hover:text-emerald-500'}>
                {contactData.emailId}
            </a>
        </div>
    )
}

export default Contact;
