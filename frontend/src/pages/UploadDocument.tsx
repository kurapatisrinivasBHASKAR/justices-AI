import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, FileText, ChevronDown, ChevronUp, Loader, Trash2 } from 'lucide-react';

interface UploadedDoc {
  filename: string;
  date: string;
  explanation: string;
  isOpen: boolean;
}

const UploadDocument = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [documents, setDocuments] = useState<UploadedDoc[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Fetch uploaded documents from SQLite
    fetch('http://localhost:8000/api/upload/documents')
      .then(res => res.json())
      .then(data => {
        if (data.documents) {
          const docs = data.documents.map((d: any) => ({
            filename: d.filename,
            date: new Date(d.created_at).toLocaleDateString(),
            explanation: d.explanation,
            isOpen: false
          }));
          setDocuments(docs);
        }
      })
      .catch(err => console.error("Failed to load documents:", err));
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    await uploadFile(file);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const uploadFile = async (file: File) => {
    setIsUploading(true);
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await fetch('http://localhost:8000/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (response.ok) {
        const newDoc: UploadedDoc = {
          filename: data.filename,
          date: new Date().toLocaleDateString(),
          explanation: data.explanation,
          isOpen: true
        };
        setDocuments(prev => [newDoc, ...prev.filter(d => d.filename !== data.filename)]);
      } else {
        alert("Upload failed: " + (data.detail || "Unknown error"));
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to connect to the server.");
    } finally {
      setIsUploading(false);
    }
  };

  const toggleDoc = (index: number) => {
    setDocuments(documents.map((doc, i) => 
      i === index ? { ...doc, isOpen: !doc.isOpen } : doc
    ));
  };

  const deleteDoc = async (index: number) => {
    const docToDelete = documents[index];
    
    // Optimistic UI update
    const newDocs = [...documents];
    newDocs.splice(index, 1);
    setDocuments(newDocs);

    try {
      await fetch(`http://localhost:8000/api/upload/${docToDelete.filename}`, {
        method: 'DELETE',
      });
    } catch (e) {
      console.error("Failed to delete from server", e);
    }
  };

  return (
    <div className="p-8 lg:p-12 max-w-5xl mx-auto w-full">
      <div className="flex items-center space-x-3 mb-8 text-white">
        <UploadCloud className="w-8 h-8 text-gold-500" />
        <h1 className="text-3xl font-bold">Upload Document</h1>
      </div>
      <p className="text-gray-400 mb-8">Upload any legal document to get a structured legal explanation powered by AI.</p>

      {/* Drag and Drop Zone */}
      <input 
        type="file" 
        accept=".pdf,.txt" 
        ref={fileInputRef} 
        onChange={handleFileSelect} 
        className="hidden" 
      />
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-16 flex flex-col items-center justify-center text-center cursor-pointer transition-colors mb-12 
          ${isUploading ? 'border-gray-600 bg-dark-700 cursor-not-allowed' : 'border-dark-500 bg-dark-800 hover:border-gold-500/50'}`}
      >
        {isUploading ? (
          <Loader className="w-12 h-12 text-gold-500 mb-4 animate-spin" />
        ) : (
          <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />
        )}
        <h3 className="text-white text-lg font-medium mb-2">
          {isUploading ? 'Analyzing Legal Document...' : <>Drag & drop your file here<br/>or click to browse</>}
        </h3>
        <p className="text-gray-500 text-sm">Supported formats: PDF, TXT (Max 20MB)</p>
      </div>

      {/* Recent Uploaded Documents */}
      {documents.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Analyzed Documents</h2>
          </div>
          
          <div className="space-y-4">
            {documents.map((doc, index) => (
              <div key={index} className="bg-dark-800 border border-dark-600 rounded-xl overflow-hidden transition-all">
                {/* Header */}
                <div 
                  className="p-4 flex items-center justify-between cursor-pointer hover:bg-dark-700/50"
                  onClick={() => toggleDoc(index)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gold-500/10 rounded-lg">
                      <FileText className="w-6 h-6 text-gold-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{doc.filename}</h4>
                      <p className="text-xs text-gray-500">Uploaded on {doc.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                       onClick={(e) => { e.stopPropagation(); deleteDoc(index); }}
                       className="text-red-400 hover:text-red-300 p-1 rounded transition-colors"
                       title="Delete document"
                    >
                       <Trash2 className="w-5 h-5" />
                    </button>
                    <button className="text-gray-400 hover:text-white">
                      {doc.isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                
                {/* Explanation Content */}
                {doc.isOpen && (
                  <div className="p-6 border-t border-dark-600 bg-dark-900/50">
                    <div className="prose prose-invert prose-sm max-w-none text-gray-300">
                      <pre className="whitespace-pre-wrap font-sans text-sm">{doc.explanation}</pre>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadDocument;


