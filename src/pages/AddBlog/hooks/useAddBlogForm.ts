import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import type { BlogDataType, ValidationType, BlogSelectOptions, BlogFormInitialValues } from '../types/addBlogFormTypes';
import type { Category } from '../../BlogsListing/types/blogsListing';

import { validateTextfield } from '../../../utils/formValidations';
import { fetchBlogCategories } from '../../BlogsListing/RestApii/blogListingRestApi.ts';

import { addBlogDetails } from '../restApii/addBlogRestApi.ts';

const getSelectedCategory = (categories: Category[], categoryId: number) => {
    return categories.find(category => category.id === categoryId);
}

const INITIAL_CATEGORIES_OPTIONS = [{ id: 0, label: "All", value: 0 }];

const useAddBlogForm = () => {

    const [categoryOptions, setCategoryOptions] = useState<BlogSelectOptions[]>(INITIAL_CATEGORIES_OPTIONS);

    const handleValidation = (values: BlogFormInitialValues) => {
        const errors: ValidationType = {};

        errors.title = validateTextfield(values.title);
        errors.shortDescription = validateTextfield(values.shortDescription);
        errors.imageUrl = validateTextfield(values.shortDescription);
        errors.author = validateTextfield(values.shortDescription);
        errors.htmlContent = validateTextfield(values.shortDescription);

        return errors;
    }

    const {  
        data: blogCategoriesData,
        // isPending: isCategoriesLoading,
        // error: categoriesError
    } = useQuery({
        queryKey: ['blogCategories'],
        queryFn: () => fetchBlogCategories()
    });

    console.log("blogCategoriesData: ",blogCategoriesData);

    useEffect(
        () => {
            if(blogCategoriesData && blogCategoriesData.length > 0) {
                setCategoryOptions(
                    blogCategoriesData.map((category: Category) => ({ 
                            id: category.id, 
                            label: category.name, 
                            value: category.id 
                        })
                    )
                );
            }
        },
        [blogCategoriesData]
    );

    const handleFormValues = useCallback(
        async (formValues: BlogDataType) => {
            try {
                console.log("FormValues: ",formValues);

                const blogCreationDate = new Date().toLocaleDateString('fr-CA');

                const selectedCategory = getSelectedCategory(blogCategoriesData, Number(formValues.category));

                const blogData = {
                    date: blogCreationDate,
                    title: formValues.title,
                    author: formValues.author,
                    image_url: formValues.imageUrl,
                    html_content: formValues.htmlContent,
                    category: selectedCategory,
                    short_description: formValues.shortDescription
                };

                console.log("BlogData: ",blogData);

                const responseData = await addBlogDetails(blogData);

                console.log("add Blog Data: ",responseData);
            } catch(err) {
                console.log("Add Blog Data Error: ", err);
            }
        },
        [blogCategoriesData]
    );

    const initialValues = {
        title: '',
        shortDescription: '',
        imageUrl: '',
        author: '',
        htmlContent: '',
        category: ''
    }

    return {
        initialValues,
        categoryOptions,
        handleValidation,
        handleFormValues
    }
}

export default useAddBlogForm;
