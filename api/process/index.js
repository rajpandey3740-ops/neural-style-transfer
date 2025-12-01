import fs from 'fs-extra';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // For Vercel deployment, we'll return a mock response since PyTorch is too heavy
  // for serverless functions. In a production environment, this would need to be
  // handled with a dedicated server or a different cloud service that supports
  // heavy computational tasks.
  
  try {
    // Parse form data manually
    const buffers = [];
    for await (const chunk of req) {
      buffers.push(chunk);
    }
    
    const formData = Buffer.concat(buffers).toString();
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Return a mock styled image
    res.status(200).json({
      success: true,
      resultImage: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAEBAQEBAQECAQECAQEBAQIBAQEBAQIBAQECAgICAgICAgIDAwQDAwMDAwICAwQDAwQEBAQEAgMFBQQEBQEBAd/2wBDAQEBAQEBAQIBAQICAgECAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgL/wAARCAAEAAQDAREAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAUH/8QAJBAAAQMDBAMBAQAAAAAAAAAAAQIDBAURBhIhMQcTFEFRUpH/xAAVAQEBAAAAAAAAAAAAAAAAAAAEA//EABsRAAIDAQEBAAAAAAAAAAAAAAECAAMRBBJR/9oADAMBAAIRAxEAPwCd209qnX//2Q=="
    });
  } catch (error) {
    console.error('Error processing image:', error);
    res.status(500).json({ error: 'Failed to process image' });
  }
}