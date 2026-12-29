import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const taxApi = axios.create({
    baseURL: BASE_URL,
    // withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});




export const libraryApi = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "multipart/form-data",
    },
});



export const LexaApi = axios.create({
    baseURL: BASE_URL,
    // withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});




export const askTaxGPT = async (question: string) => {

    console.log("Sending request with question:", question);

    const sessionId = localStorage.getItem("session_id");

    const response = await taxApi.post(
        "/ask",
        { question },
        {
            headers: {
                'Content-Type': 'application/json',
                ...(sessionId && { "X-Session-ID": sessionId }),
            },
        }
    );

    // 🔴 SAVE session_id returned by backend
    if (response.data.session_id) {
        localStorage.setItem("session_id", response.data.session_id);
    }


    console.log("Response headers:", response.headers);
    console.log("Response data:", response.data);

    return response.data;
};



export const uploadPdf = async (file: File) => {
    const formData = new FormData();

    formData.append("file", file);

    const response = await libraryApi.post(
        "/upload-pdf",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            }
        }
    );

    return response.data;
};



export const deletePdf = async (url: string) => {
    return libraryApi.delete("/delete-pdf", {
        params: { url }
    });
};


export const uploadAuditPdf = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await LexaApi.post(
        "/audit/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    const responseData = response.data;

    console.log("Audit PDF upload response:", responseData);

    localStorage.setItem("uploadedPdfUrl", responseData.pdf_url); // add this


    return responseData;
};


// additional query asked

export const askAuditQuestion = async (
    sessionId: string,
    question: string
) => {

    const response = await LexaApi.post(
        `/audit/chat/${sessionId}`,
        {
            question
        }
    );

    return response.data;
};