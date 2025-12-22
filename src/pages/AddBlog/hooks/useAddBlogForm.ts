import { validateTextfield } from '../../../utils/formValidations';
import type { ValidationType } from '../types/addBlogFormTypes';

const useAddBlogForm = () => {

    const handleValidation = (values) => {
        const errors: ValidationType = {};

        errors.title = validateTextfield(values.title);
        errors.shortDescription = validateTextfield(values.shortDescription);
        errors.imageUrl = validateTextfield(values.shortDescription);
        errors.author = validateTextfield(values.shortDescription);
        errors.htmlContent = validateTextfield(values.shortDescription);

        return errors;
    }

    const handleFormValues = (values) => {
        console.log("FormValues: ",values)
    }

    const initialValues = {
        title: null,
        shortDescription: null,
        imageUrl: null,
        author: null,
        htmlContent: null
    }

    return {
        initialValues,
        handleValidation,
        handleFormValues
    }
}

export default useAddBlogForm;
