
import { useRef, useState } from "react";

function UploadPanel() {
    const fileInputRef = useRef(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [error, setError] = useState("");

    function handleFileChange(event) {
        const file = event.target.files[0];

        if (!file) return;

        const allowedExtensions = [".pcap", ".pcapng"];
        const fileName = file.name.toLowerCase();

        const isValid = allowedExtensions.some((extension) =>
            fileName.endsWith(extension)
        );

        if (!isValid) {
            setSelectedFile(null);
            setError("Unsupported file type. Please select a PCAP or PCAPNG file.");
            event.target.value = "";
            return;
        }

        setError("");
        setSelectedFile(file);
    }

    function handleRemoveFile() {
        setSelectedFile(null);
        setError("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    function formatFileSize(bytes) {
        if (bytes < 1024) return `${bytes} Bytes`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;

        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return (
        <section className="upload-section">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">TRAFFIC ANALYSIS</p>
                    <h2>Analyze Network Traffic</h2>
                </div>
            </div>

            <div className="upload-card">
                <div className="upload-icon">↑</div>

                <h3>Upload Network Capture</h3>

                <p>
                    Select a PCAP or PCAPNG file to start analyzing
                    network traffic.
                </p>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pcap,.pcapng"
                    hidden
                    onChange={handleFileChange}
                />

                <button
                    type="button"
                    className="primary-button"
                    onClick={() => fileInputRef.current?.click()}
                >
                    Browse Files
                </button>

                {error && (
                    <p className="upload-error">{error}</p>
                )}

                {selectedFile && (
                    <div className="selected-file">
                        <div>
                            <strong>{selectedFile.name}</strong>
                            <p>{formatFileSize(selectedFile.size)}</p>
                        </div>

                        <button
                            type="button"
                            onClick={handleRemoveFile}
                            className="remove-file-button"
                        >
                            Remove
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}

export default UploadPanel;
