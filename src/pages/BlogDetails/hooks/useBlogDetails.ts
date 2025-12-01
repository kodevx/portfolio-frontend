// import { useQuery } from "@tanstack/react-query";

const blog_details = [{
    title: 'What is Lorem Ipsum Lorem Ipsum is simply dummy text of the printing?',
    short_description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    author: 'Johnny',
    date: 'June 14, 2025',
    image_url: 'https://p0.piqsels.com/preview/572/875/699/abstract-expressionism-abstract-painting-art-artistic-thumbnail.jpg',
    html_content: '',
    category: {
        id: 2,
        name: 'Coding',
        color: 'text-orange-500'
    },
}];

const useBlogDetails = (props) => {

    const { blogsId } = props;

    return {
        data: blog_details[0]
    }
}

export default useBlogDetails;
