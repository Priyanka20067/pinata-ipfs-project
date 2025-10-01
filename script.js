 // ✅ Use JWT only (safe for frontend)
    const PINATA_JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI0YmNlNGI0NS0yOGY2LTQ2MDQtYmY5Ny03ZGFhNmIzNDU3ZjgiLCJlbWFpbCI6ImdyZWVucGVha3ByaXlhQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6IkZSQTEifSx7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6Ik5ZQzEifV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiI5MDE3NGNlM2E0NWNjMGUxMDQzZiIsInNjb3BlZEtleVNlY3JldCI6IjFmMTNlMjljNjNkOGUyM2YwODkwNDkzY2FiZmJiYTYwMDM1NDU1MWZmZWM1YmM0MjUzNjM2ODhkNThjODEyNWMiLCJleHAiOjE3OTA4NjE1NDd9.5hISEKs9IgXKa952QbQzIXdJsF5I8lDU4Ep-3SfD9P4"; 

    const uploadArea = document.getElementById("uploadArea");
    const fileInput = document.getElementById("fileInput");
    const fileName = document.getElementById("fileName");

    // Click area to open file picker
    uploadArea.addEventListener("click", () => fileInput.click());

    // Show file name when selected
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        fileName.textContent = file.name;
        gsap.from("#fileName", { duration: 0.4, scale: 0.8, opacity: 0, ease: "back.out(2)" });
      }
    });

    // Upload function
    async function uploadToIPFS() {
      const file = fileInput.files[0];
      const status = document.getElementById("status");
      const output = document.getElementById("output");
      const btnText = document.getElementById("btnText");

      if (!file) {
        status.textContent = "Please select a file first";
        status.className = "mt-6 text-center text-red-400 min-h-6";
        return;
      }

      btnText.textContent = "Uploading...";
      status.textContent = "⏳ Uploading to IPFS...";
      status.className = "mt-6 text-center text-yellow-400 min-h-6";

      let data = new FormData();
      data.append("file", file);

      try {
        const response = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${PINATA_JWT}`,
          },
          body: data,
        });

        const result = await response.json();
        console.log("Pinata Response:", result);

        if (result.IpfsHash) {
          status.textContent = "✅ Upload successful!";
          status.className = "mt-6 text-center text-green-400 min-h-6";

          output.innerHTML = `
            <div class="bg-gray-700 border border-gray-600 rounded-xl p-4 mt-4">
              <p class="text-gray-300 text-sm mb-2">IPFS Hash:</p>
              <code class="text-gray-400 text-xs break-all">${result.IpfsHash}</code>
              <p class="mt-3 text-blue-400 underline">
                <a href="https://gateway.pinata.cloud/ipfs/${result.IpfsHash}" target="_blank">
                  View on IPFS
                </a>
              </p>
              ${
                file.type.startsWith("image/")
                  ? `<img src="https://gateway.pinata.cloud/ipfs/${result.IpfsHash}" alt="Uploaded File" class="mt-3 rounded-lg"/>`
                  : `<p class="text-gray-400 mt-2">File uploaded but not previewable.</p>`
              }
            </div>
          `;
        } else {
          status.textContent = "❌ Upload failed (No hash returned)";
          status.className = "mt-6 text-center text-red-400 min-h-6";
        }
      } catch (error) {
        console.error("Upload error:", error);
        status.textContent = "❌ Upload failed. Check console.";
        status.className = "mt-6 text-center text-red-400 min-h-6";
      }

      btnText.textContent = "Upload to IPFS";
    }