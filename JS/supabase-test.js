const SUPABASE_URL = "https://ntxchwdljxhafpyujqul.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50eGNod2RsanhoYWZweXVqcXVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNTM4NjksImV4cCI6MjExMjYyOTg2OX0.paZbDuBvEzTen5ZFBs2ZEY71mhPavspEFNz03xPjpD4";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
async function loadData() {
  const { data, error } = await supabaseClient.from("student_dsl_68").select("*");

  if (error) {
    console.error("Error:", error.message);
    return;
  }

  const list = document.getElementById("data-row");
  data.forEach((row) => {

    const tr = document.createElement("tr");

    const tdId = document.createElement("td");
    tdId.textContent = row.id;
    tr.appendChild(tdId);

    const tdName = document.createElement("td");
    tdName.textContent = row.fnamelname;
    tr.appendChild(tdName);

    const tdStudentId = document.createElement("td");
    tdStudentId.textContent = row.Major;
    tr.appendChild(tdStudentId);

    const tdMajor = document.createElement("td");
    tdMajor.textContent = row.คณะ;
    tr.appendChild(tdMajor);

    const tdEduCheck = document.createElement("td");
    tdEduCheck.textContent = row.eduRank;
    tr.appendChild(tdEduCheck);

    const tdDate = document.createElement("td");
    tdDate.textContent = row.date;
    tr.appendChild(tdDate);

    list.appendChild(tr);
  });
}

loadData();