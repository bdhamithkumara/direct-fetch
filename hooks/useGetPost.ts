import { getPost } from "@/services/getPost";

const useGetPost = () => {

    const callGetPostData = async (keyword : string) => {
        const response = await getPost(keyword);
        return response;
    }

    return {
        callGetPostData
    }

}

export default useGetPost;