import pdfToText from "react-pdftotext";

async function extractTextFromPDF(file) {
  const raw = await pdfToText(file);
  console.log("RAW text:", raw); 

  const cleaned = raw
    .replace(/\b([A-Za-z0-9])\s(?=[A-Za-z0-9]\b)/g, "$1")  
    .replace(/(\d)\s\.\s(\d)/g, "$1.$2")                     
    .replace(/[ \t]+/g, " ")                                  
    .replace(/\r\n|\r/g, "\n")
    .replace(/(?<=\S)\s+(?=\S)/g, '')                               

  console.log("CLEANED text:", cleaned);
  return cleaned;
}

function parseFields(text, fileIndex) {

  // Name 
  const nameMatch = text.match(/Name\s*[:\-]?\s*([A-Za-z]+(?:[ \t]+[A-Za-z]+)*)/i);
  const name = nameMatch ? nameMatch[1].trim() : `Candidate ${fileIndex}`;

  // Location
  const cities = ["Coimbatore", "Salem", "Chennai", "Bangalore", "Trichy", "Madurai", "Erode", "Mumbai", "Delhi", "Hyderabad"];
  let location = "Not Found";
  for (const city of cities) {
    if (text.toLowerCase().includes(city.toLowerCase())) {
      location = city;
      break;
    }
  }

  const degreeMap = [
    { keyword: "M.Tech", label: "M.Tech" }, { keyword: "MTech",  label: "M.Tech" },
    { keyword: "B.Tech", label: "B.Tech" }, { keyword: "BTech",  label: "B.Tech" },
    { keyword: "MCA",    label: "MCA"    }, { keyword: "M.Sc",   label: "MSc"    },
    { keyword: "MSc",    label: "MSc"    }, { keyword: "MSC",    label: "MSc"    },
    { keyword: "B.Sc",   label: "BSc"    }, { keyword: "BSc",    label: "BSc"    },
    { keyword: "BSC",    label: "BSc"    }, { keyword: "BCA",    label: "BCA"    },
    { keyword: "BE",     label: "BE"     }, { keyword: "ME",     label: "ME"     },
  ];
  let degree = "Not Found";
  for (const { keyword, label } of degreeMap) {
    if (text.toLowerCase().includes(keyword.toLowerCase())) {
      degree = label;
      break;
    }
  }

  // CGPA 
  let cgpa = 0;
  const cgpaMatch = text.match(/CGPA\s*[:\-]?\s*(\d+(?:\.\d+)?)/i);
  if (cgpaMatch) {
    cgpa = parseFloat(cgpaMatch[1]);
    if (cgpa > 10) cgpa = parseFloat((cgpa / 10).toFixed(2));
  }

  // 10th
  const tenthMatch = text.match(/(?:tenth|10th|SSC|SSLC)\s*[:\-]?\s*(\d{2,3}(?:\.\d+)?)/i);
  const tenth = tenthMatch ? parseFloat(tenthMatch[1]) : 0;

  // 12th
  const twelfthMatch = text.match(/(?:twelfth|12th|HSC|Plus\s*Two)\s*[:\-]?\s*(\d{2,3}(?:\.\d+)?)/i);
  const twelfth = twelfthMatch ? parseFloat(twelfthMatch[1]) : 0;

  // Skills
  const skillsMatch = text.match(/Skills?\s*[:\-]?\s*([^\n]{2,200})/i);
  let skills = [];
  if (skillsMatch) {
    skills = skillsMatch[1]
      .split(/[,|•·]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 1 && s.length < 30)
      .slice(0, 8);
  }
  if (skills.length === 0) skills = ["Not listed"];

  return { name, location, degree, cgpa, tenth, twelfth, skills };
}

export async function parseResume(file, fileIndex) {
  let fields;
  const fileUrl = URL.createObjectURL(file);
// const fileUrl = await new Promise((resolve, reject) => {
//   const reader = new FileReader();

//   reader.onload = (e) => resolve(e.target.result);

//   reader.onerror = (err) => reject(err);

//   reader.readAsDataURL(file);
// });


  try {
    if (file.type === "application/pdf") {
      const text = await extractTextFromPDF(file);
      fields = parseFields(text, fileIndex);
    } else {
      fields = {
        name: `Candidate ${fileIndex} (${file.name})`,
        location: "Not Found", degree: "Not Found",
        cgpa: 0, tenth: 0, twelfth: 0, skills: ["Not listed"],
      };
    }
  } catch (error) {
    console.warn(`Could not parse "${file.name}":`, error.message);
    fields = {
      name: `Candidate ${fileIndex} (${file.name})`,
      location: "Not Found", degree: "Not Found",
      cgpa: 0, tenth: 0, twelfth: 0, skills: ["Not listed"],
    };
  }

  return {
    id: Date.now().toString() + fileIndex,
    fileName: file.name,
    fileUrl,
    ...fields,
  };
}
