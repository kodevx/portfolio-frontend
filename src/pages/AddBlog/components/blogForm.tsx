import { Formik, Field, Form } from "formik";

import type { BlogFormType } from '../types/addBlogFormTypes';

import Button from "../../../components/common/Button";
import Select from "../../../components/common/Select";

import { validateTextfield, validateImageUrl } from '../../../utils/formValidations';

const BlogForm: React.FC<BlogFormType> = (props) => {

    const { 
        categoryOptions,
        handleSubmit,
        initialValues,
        handleValidation
    } = props;

    return (
        <div>
            <h4 className={"flex justify-center items-center my-15 font-gotham text-2xl tracking-widest"}>
                {'ADD BLOG DETAILS'}
            </h4>
            <Formik
                initialValues={initialValues}
                validate={handleValidation}
                onSubmit={(values) => handleSubmit(values)}
            >
                {({ touched, errors, isValidating, handleChange, handleBlur }) => (
                    <Form className={"flex flex-col justify-center items-center font-alan"}>
                        <div className="mb-14">
                            <Field 
                                name={"title"} 
                                type={"text"} 
                                onChange={handleChange}
                                onBlur={handleBlur}
                                validate={validateTextfield}
                                className={"border-4 rounded-4xl border-gray-200 shadow-xl w-120 sm:w-150 md:w-170 lg:w-250 h-15 p-5 outline-none"} 
                                placeholder={'Enter a Title for the Blog'} 
                            />
                            {errors.title && touched.title && <div className="mt-5 ml-6 text-red-500 transition delay-50 duration-300 ease-out">{errors.title}</div>}
                        </div>
                        <div className="mb-14">
                            <Field
                                name={"shortDescription"} 
                                type={"text"} 
                                onChange={handleChange}
                                onBlur={handleBlur}
                                validate={validateTextfield}
                                placeholder={'Enter a Short Description for the Blog'} 
                                className={"border-4 rounded-4xl border-gray-200 shadow-xl h-15 w-120 sm:w-150 md:w-170 lg:w-250 p-5 outline-none"} 
                            />
                            {errors.shortDescription && touched.shortDescription && <div className="mt-5 ml-6 text-red-500">{errors.shortDescription}</div>}
                        </div>
                        <div className="mb-14">
                            <Field 
                                name={"imageUrl"} 
                                type={"text"} 
                                onChange={handleChange}
                                onBlur={handleBlur}
                                validate={validateImageUrl}
                                placeholder={'Enter an Image URL for the Blog'} 
                                className={"border-4 rounded-4xl border-gray-200 shadow-xl h-15 w-120 sm:w-150 md:w-170 lg:w-250 p-5 outline-none"} 
                            />
                            {errors.imageUrl && touched.imageUrl && <div className="mt-5 ml-6 text-red-500">{errors.imageUrl}</div>}
                        </div>
                        <div className="mb-14">
                            <Field 
                                name={"author"}
                                type={"text"} 
                                onChange={handleChange}
                                onBlur={handleBlur}
                                validate={validateTextfield}
                                placeholder={'Enter Author Name for the Blog'} 
                                className={"border-4 rounded-4xl border-gray-200 shadow-xl h-15 w-120 sm:w-150 md:w-170 lg:w-250 p-5 outline-none"} 
                            />
                            {errors.author && touched.author && <div className="mt-5 ml-6 text-red-500">{errors.author}</div>}
                        </div>
                        <div className="mb-14">
                            <Select 
                                name={"category"}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                options={categoryOptions}
                                placeholder={'Select Category'}
                                styles={'h-14 w-120 text-gray-500 px-4 sm:w-150 md:w-170 lg:w-250 border-4 border-gray-200 rounded-full p-1'}
                            />
                            {errors.htmlContent && touched.htmlContent && <div className="mt-5 ml-6 text-red-500">{errors.htmlContent}</div>}
                        </div>
                        <div className="mb-14">
                            <textarea
                                name={"htmlContent"}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                required={true}
                                placeholder={'Enter HTML Content for the Blog'} 
                                className={"border-4 rounded-xl border-gray-200 shadow-xl h-100 w-120 sm:w-150 md:w-170 lg:w-250 p-6 outline-none overflow-auto [&::-webkit-scrollbar]:h-44 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full"} 
                            />
                            {errors.htmlContent && touched.htmlContent && <div className="mt-5 ml-6 text-red-500">{errors.htmlContent}</div>}
                        </div>
                        <Button 
                            disabled={isValidating} 
                            type={"submit"}
                            style={"border-2 disabled:cursor-not-allowed active:scale-95 hover:transition delay-50 duration-300 ease-out hover:scale-105 border-black rounded-full h-12 w-50 font-gotham font-bold"}
                        >
                            SUBMIT
                        </Button>
                    </Form>
                )}
            </Formik>
        </div>
    )
}

export default BlogForm;
