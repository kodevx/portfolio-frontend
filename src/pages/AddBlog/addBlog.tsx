
import BlogForm from './components/blogForm';
import useAddBlogForm from './hooks/useAddBlogForm';

const AddBlogForm = () => {

    const { 
        initialValues,
        handleValidation,
        handleFormValues
    } = useAddBlogForm();

    return (
        <div>
            <BlogForm 
                initialValues={initialValues}
                handleSubmit={handleFormValues}
                validateTextField={handleValidation}
            />
        </div>
    )
}

export default AddBlogForm;
