export function createUploadHandler(endpoint) {
    return function uploadHandler(blobInfo) {
        return new Promise((resolve, reject) => {
            const formData = new FormData();
            formData.append("file", blobInfo.blob(), blobInfo.filename());

            fetch(endpoint, { method: "POST", body: formData })
                .then((res) => {
                    if (!res.ok) throw new Error("Upload request failed");
                    return res.json();
                })
                .then((data) => {
                    if (data.url) resolve(data.url);
                    else reject("Upload response missing url");
                })
                .catch((err) => reject(err.message || "Upload failed"));
        });
    };
}