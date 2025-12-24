
import BlogForm from './components/blogForm';
import useAddBlogForm from './hooks/useAddBlogForm';

const AddBlogForm = () => {

    const { 
        initialValues,
        categoryOptions,
        handleValidation,
        handleFormValues
    } = useAddBlogForm();

    return (
        <div>
            <BlogForm 
                initialValues={initialValues}
                categoryOptions={categoryOptions}
                handleSubmit={handleFormValues}
                validateTextField={handleValidation}
            />
        </div>
    )
}

export default AddBlogForm;
