import { ResumeData } from '@/types/resume'

export const exportToPDF = async (
  element: HTMLElement,
  filename: string = 'resume.pdf'
): Promise<void> => {
  try {
    // Dynamically import html2pdf.js to avoid SSR issues
    const html2pdf = (await import('html2pdf.js')).default

    const opt = {
      margin: 10,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    }

    await html2pdf().set(opt).from(element).save()
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw new Error('Failed to generate PDF')
  }
}

export const generateResumeFilename = (data: ResumeData): string => {
  const name = data.personalInfo.name || 'resume'
  const cleanName = name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()
  return `${cleanName}_resume.pdf`
}
