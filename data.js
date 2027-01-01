/* NGOMetrics by Patriot Snark: all the data. Every text is [English, Indonesian].
   ck    = the 15 checks, in the order of CHECKS: [value, note, source]. 1 located, 0.5 partial or dated, 0 searched but not located, null not checked yet.
   tot   = total money from donors: v in rupiah (or x as text), y period, w what it counts, s source.
   cases = list of cases, null if not searched yet.
   donors = [name, type, rupiah, note]. Types are in DTYPE. DLOGO maps a donor to its logo under logos/.
   Every source number points to the NGO's own "src" list, counted from 0. logo: 1 means logos/<id>.png exists. */
const AS_OF = ["1 January 2027","1 Januari 2027"];
const FIELDS = {
 "gov": ["Anti-corruption and democracy","Antikorupsi dan Demokrasi"],
 "law": ["Law and human rights","Hukum dan HAM"],
 "env": ["Environment","Lingkungan"],
 "aid": ["Humanitarian and zakat","Kemanusiaan dan Zakat"],
 "res": ["Policy research","Riset Kebijakan"]
};
const PILLARS = [
 {"id":"money","w":25,"n":["Accounts","Laporan Keuangan"],"c":[5,6,7]},
 {"id":"donor","w":25,"n":["Donors","Donatur"],"c":[8,9,12]},
 {"id":"board","w":15,"n":["Governance","Tata Kelola"],"c":[2,3,4]},
 {"id":"work","w":15,"n":["Reporting","Pelaporan Kegiatan"],"c":[10,11]},
 {"id":"legal","w":10,"n":["Legal identity","Identitas Hukum"],"c":[0,1]},
 {"id":"open","w":10,"n":["Independence and access","Independensi dan Akses"],"c":[13,14]}
];
const CHECKS = [
 ["Legal form and deed","Bentuk Hukum dan Akta"],
 ["Founding date","Tanggal Pendirian"],
 ["Current leader named","Pimpinan Saat Ini"],
 ["Board published","Susunan Pengurus"],
 ["Separate supervisors","Pengawas Terpisah"],
 ["Financial accounts published","Laporan Keuangan Terbuka"],
 ["Accounts for 2024 or later","Laporan Keuangan 2024 atau Sesudahnya"],
 ["Independent audit","Audit Independen"],
 ["Donors named","Nama Donatur"],
 ["Amount per donor","Nilai per Donatur"],
 ["Annual report","Laporan Tahunan"],
 ["Results in numbers","Hasil dalam Angka"],
 ["Total money received","Total Dana Diterima"],
 ["Funding rules stated","Aturan Penerimaan Dana"],
 ["Public information channel","Kanal Informasi Publik"]
];
const KIND = {
 "court": ["Court ruling","Putusan pengadilan"],
 "gov": ["Government action","Tindakan pemerintah"],
 "police": ["Police report","Laporan polisi"],
 "attack": ["Attack or pressure","Serangan atau tekanan"],
 "dispute": ["Public dispute","Polemik publik"],
 "history": ["Background","Latar belakang"]
};
const DTYPE = {
 "g": ["Foreign government","Pemerintah asing"],
 "f": ["International foundation","Yayasan internasional"],
 "n": ["International organization","Organisasi internasional"],
 "d": ["Indonesian body","Lembaga Indonesia"],
 "p": ["Program","Program"],
 "x": ["Not identified yet","Belum teridentifikasi"],
 "u": ["Public and own funds","Publik dan dana sendiri"],
 "c": ["Company","Perusahaan"]
};
const SAME = {
 "Australia Indonesia Partnership for Justice": "Australian government",
 "Australian Aid (AusAID)": "Australian government",
 "DFID": "UK government (DFID, now FCDO)",
 "Norad": "Norwegian government",
 "NICFI": "Norwegian government",
 "Government of Canada": "Canadian government",
 "UK FCDO": "UK government (DFID, now FCDO)",
 "Embassy of the Netherlands": "Dutch government",
 "Skoll Award": "Skoll Foundation",
 "Cowater": "Cowater International",
 "TI Australia": "TI Australia",
 "USAID": "US government (USAID and others)",
 "US Government": "US government (USAID and others)",
 "Australian Government": "Australian government",
 "Global Affairs Canada": "Canadian government",
 "CIDA": "Canadian government"
};
const DLOGO = {
 "Open Society Foundations": "d/osf",
 "Ford Foundation": "d/ford",
 "Climate and Land Use Alliance": "d/clua",
 "European Climate Foundation": "d/ecf",
 "Packard Foundation": "d/packard",
 "Kurawal Foundation": "d/kurawal",
 "US government (USAID and others)": "d/us",
 "GIZ": "d/giz",
 "IFES": "d/ifes",
 "Hivos": "d/hivos",
 "Internews": "d/internews",
 "Open Contracting Partnership": "d/ocp",
 "Australian government": "d/au",
 "TI Secretariat": "d/ti",
 "TI Australia": "d/ti",
 "Oxfam": "d/oxfam",
 "UK government (DFID, now FCDO)": "d/gb",
 "Indonesia Corruption Watch": "icw",
 "Vital Strategies": "d/vital",
 "Partnership (Kemitraan)": "kemitraan",
 "Canadian government": "d/ca",
 "Gates Foundation": "d/gates",
 "The Power of Nutrition": "d/pon",
 "UN Women": "d/unwomen",
 "LEGO Foundation": "d/lego",
 "Mars Wrigley": "d/mars",
 "Cargill": "d/cargill",
 "Mondelez": "d/mondelez",
 "Unilever": "d/unilever",
 "Johnson & Johnson": "d/jnj",
 "P&G": "d/pg",
 "Hyundai Motor": "d/hyundai",
 "Accenture": "d/accenture",
 "WWF": "wwf",
 "Jhpiego": "d/jhpiego",
 "Greenpeace Southeast Asia Foundation": "greenpeace",
 "Government of Indonesia": "d/id",
 "The Nature Conservancy": "d/tnc",
 "Conservation International": "d/ci",
 "Global Fund for Coral Reefs": "d/gfcr",
 "Boeing Community Investment Fund": "d/boeing",
 "Norwegian government": "d/no",
 "Dutch government": "d/nl",
 "Tenure Facility": "d/tenure",
 "Skoll Foundation": "d/skoll",
 "Wikimedia Foundation": "d/wikimediafoundation",
 "Thousand Currents": "d/thousand",
 "Christensen Fund": "d/christensen",
 "GATC": "d/gatc",
 "Adaptation Fund": "d/af",
 "UNEP": "d/unep",
 "IDH": "d/idh",
 "UNODC": "d/unodc",
 "The Asia Foundation": "d/taf",
 "Global Fund": "d/globalfund",
 "Luminate": "d/luminate",
 "Citi Foundation": "d/citi",
 "AstraZeneca": "d/az"
};
const LINKS = [
 {
  "h": ["ICW to TI Indonesia","ICW ke TI Indonesia"],
  "b": [
   "ICW appears as a grant maker in TI Indonesia's accounts, with Rp455.3 million in 2020 and Rp197.9 million in 2021.",
   "ICW tercatat sebagai pemberi hibah dalam laporan TI Indonesia, yaitu Rp455,3 juta pada 2020 dan Rp197,9 juta pada 2021."
  ],
  "s": [["tii",0]]
 },
 {
  "h": ["Yohanes Danang Widoyoko","Yohanes Danang Widoyoko"],
  "b": [
   "Secretary general of TI Indonesia in its 2021 accounts, and listed as Yohanes Danang on the ICW board in ICW's 2023 accounts.",
   "Sekretaris jenderal TI Indonesia dalam laporan 2021, dan tercantum sebagai Yohanes Danang di jajaran pengurus ICW dalam laporan 2023."
  ],
  "s": [["tii",0],["icw",0]]
 },
 {
  "h": ["Bivitri Susanti","Bivitri Susanti"],
  "b": [
   "On the TI Indonesia board in its 2021 accounts, and listed on the ICW board in ICW's 2023 accounts.",
   "Pengurus TI Indonesia dalam laporan 2021, dan tercantum sebagai pengurus ICW dalam laporan 2023."
  ],
  "s": [["tii",0],["icw",0]]
 },
 {
  "h": ["Usman Hamid","Usman Hamid"],
  "b": [
   "Executive director of Amnesty International Indonesia, on the TI Indonesia board in its 2021 accounts, and KontraS coordinator from 2004 to 2010.",
   "Direktur eksekutif Amnesty International Indonesia, pengurus TI Indonesia dalam laporan 2021, dan koordinator KontraS dari 2004 sampai 2010."
  ],
  "s": [["amnesty",2],["tii",0]]
 },
 {
  "h": ["Dompet Dhuafa and ACT","Dompet Dhuafa dan ACT"],
  "b": [
   "Dompet Dhuafa's own timeline lists the birth of ACT among its early milestones. They are separate organizations.",
   "Linimasa resmi Dompet Dhuafa mencantumkan lahirnya ACT sebagai tonggak awal. Keduanya adalah lembaga terpisah."
  ],
  "s": [["dd",0]]
 },
 {
  "h": ["Haris Azhar and a joint report","Haris Azhar dan laporan bersama"],
  "b": [
   "The report behind the Luhut case came from nine groups, including YLBHI and WALHI. Haris Azhar also sits on the KontraS board for 2023 to 2026.",
   "Laporan di balik kasus Luhut disusun sembilan organisasi, termasuk YLBHI dan WALHI. Haris Azhar juga pengurus KontraS periode 2023 sampai 2026."
  ],
  "s": [["kontras",5],["kontras",3]]
 },
 {
  "h": ["TuK INDONESIA and WALHI","TuK INDONESIA dan WALHI"],
  "b": [
   "They staged a joint protest against RSPO in November 2026, and WALHI backed TuK in court against Bank Mandiri.",
   "Keduanya menggelar aksi bersama terhadap RSPO pada November 2026, dan WALHI mendukung TuK di pengadilan melawan Bank Mandiri."
  ],
  "s": [["tuk",10],["tuk",11]]
 },
 {
  "h": ["INFID and ELSAM","INFID dan ELSAM"],
  "b": ["ELSAM was formed in 1993 by activists who belonged to the INFID network.","ELSAM dibentuk pada 1993 oleh aktivis yang tergabung dalam jaringan INFID."],
  "s": [["elsam",3]]
 },
 {
  "h": ["Kemitraan and YLBHI","Kemitraan dan YLBHI"],
  "b": [
   "Kemitraan is ranked here as an NGO, and also appears among YLBHI's donors in 2005.",
   "Kemitraan diperingkat di sini sebagai LSM, dan juga tercatat sebagai donatur YLBHI pada 2005."
  ],
  "s": [["ylbhi",4]]
 }
];
const NEXT = [
 ["Imparsial","Imparsial","law"],
 ["Yayasan Project HOPE","Project HOPE","aid"],
 ["Jaringan Advokasi Tambang","JATAM","env"],
 ["Indonesian Center for Environmental Law","ICEL","env"],
 ["Trend Asia","Trend Asia","env"],
 ["Konsorsium Pembaruan Agraria","KPA","law"],
 ["Migrant CARE","Migrant CARE","law"],
 ["Forum Indonesia untuk Transparansi Anggaran","FITRA","gov"],
 ["Yayasan Lembaga Konsumen Indonesia","YLKI","gov"]
];
const NGOS = [
 {
  "id": "icw",
  "ab": "ICW",
  "name": "Indonesia Corruption Watch",
  "legal": "Perkumpulan Indonesia Corruption Watch",
  "f": "gov",
  "col": "#b3261e",
  "web": "antikorupsi.org",
  "since": 1998,
  "line": [
   "The corruption watchdog started by legal aid activists one month after Soeharto fell.",
   "Pemantau korupsi yang dirintis aktivis bantuan hukum sebulan setelah Soeharto mundur."
  ],
  "facts": [
   [["Founded","Berdiri"],["21 June 1998","21 Juni 1998"],7],
   [["Founders","Pendiri"],["Activists from the Indonesian Legal Aid Foundation (YLBHI)","Aktivis Yayasan Lembaga Bantuan Hukum Indonesia (YLBHI)"],7],
   [["Legal form","Bentuk hukum"],["Association (perkumpulan), registered in 2009 under Deed No. 53","Perkumpulan, terdaftar tahun 2009 dengan Akta No. 53"],0],
   [["Coordinator","Koordinator"],["Agus Sunaryanto","Agus Sunaryanto"],0],
   [["Deputy coordinator","Wakil koordinator"],["Siti Juliantari Rachman","Siti Juliantari Rachman"],0],
   [["Head of the board","Ketua pengurus"],["Sely Martini","Sely Martini"],0],
   [["Supervisor","Pengawas"],["Emerson Yuntho","Emerson Yuntho"],0],
   [["Total assets, 2023","Total aset, 2023"],["Rp37.9 billion","Rp37,9 miliar"],0]
  ],
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2022",14.49,22.42],["2023",20.3,24.75]],
   "s": 0,
   "note": [
    "Spending passed income in both years, leaving deficits of Rp7.9 billion in 2022 and Rp4.5 billion in 2023.",
    "Belanja melebihi penerimaan pada kedua tahun, dengan defisit Rp7,9 miliar pada 2022 dan Rp4,5 miliar pada 2023."
   ]
  },
  "prog": [
   [
    ["Corruption campaigns","Kampanye Antikorupsi"],
    ["Public campaigns against corruption in the state and the economy.","Kampanye publik melawan korupsi di sektor negara dan ekonomi."]
   ],
   [
    ["Citizen monitoring","Pemantauan Warga"],
    ["Helps the public report corruption and follow how cases are handled.","Mendorong warga melaporkan korupsi dan mengawal penanganan kasusnya."]
   ],
   [
    ["Legal and bureaucratic reform","Reformasi Hukum dan Birokrasi"],
    ["Pushes changes in law, politics, and public administration.","Mendorong perubahan hukum, politik, dan birokrasi."]
   ],
   [
    ["Capacity building","Penguatan Kapasitas"],
    ["Trains groups that work on corruption across the country.","Melatih kelompok yang bergerak dalam isu korupsi di berbagai daerah."]
   ]
  ],
  "dt": [
   "Grantors named in the 2022 and 2023 audited notes. Amounts per grantor are in the report, but we have not transcribed them because the table did not extract cleanly.",
   "Pemberi hibah yang disebut dalam catatan audit 2022 dan 2023. Nilai per pemberi hibah ada di laporan, tetapi belum kami salin karena tabelnya tidak terbaca utuh."
  ],
  "donors": [
   ["Open Society Foundations","f"],
   ["Ford Foundation","f"],
   ["Climate and Land Use Alliance","f"],
   ["European Climate Foundation","f"],
   ["Packard Foundation","f"],
   ["Kurawal Foundation","d"],
   ["USAID","g",null,["via MSI","melalui MSI"]],
   ["Integritas","p"],
   ["MADANI","p"],
   ["GIZ","g"],
   ["IFES","n"],
   ["NDI","n"],
   ["Hivos","n"],
   ["Internews","n"],
   ["Open Contracting Partnership","n"],
   ["DDP","x",null,["as printed","sesuai cetakan"]]
  ],
  "ds": 0,
  "ck": [
   [1,["Deed No. 53 of 11 June 2009, later changes ratified in October 2023","Akta No. 53 tanggal 11 Juni 2009, perubahan disahkan Oktober 2023"],0],
   [1,["21 June 1998","21 Juni 1998"],7],
   [1,["Coordinator named","Nama koordinator tersedia"],0],
   [1,["Board members listed in the 2023 accounts","Nama pengurus ada di laporan 2023"],0],
   [1,["Supervisor listed apart from the board","Pengawas tercantum terpisah dari pengurus"],0],
   [1,["Posted for 2005, and each year from 2011","Terbit untuk 2005, dan setiap tahun sejak 2011"],3],
   [1,["2024 report posted","Laporan 2024 sudah terbit"],2],
   [1,["Accounts carry an independent auditor's report","Laporan disertai laporan auditor independen"],0],
   [1,["16 grantors and programs named","16 pemberi hibah dan program disebutkan"],0],
   [1,["Receipts shown by grantor in the notes","Penerimaan dirinci per pemberi hibah"],0],
   [0.5,["ICW says it publishes one every year. We have not located a recent copy","ICW menyatakan menerbitkannya setiap tahun. Salinan terbaru belum kami temukan"],4],
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["Rp14.3 billion from grant makers in 2023","Rp14,3 miliar dari pemberi hibah pada 2023"],0],
   [1,["Statutes bar state and regional budget money","Anggaran dasar melarang dana APBN dan APBD"],5],
   [1,["Written policy on information requests","Ada kebijakan tertulis soal permintaan informasi"],4]
  ],
  "rec": [
   [["ICW says its statutes bar it from taking money from the state or regional budget.","ICW menyatakan anggaran dasarnya melarang penerimaan dana APBN dan APBD."],5],
   [
    [
     "It passed grants to Transparency International Indonesia in 2020 and 2021, according to that organization's accounts.",
     "ICW menyalurkan hibah ke Transparency International Indonesia pada 2020 dan 2021 menurut laporan keuangan lembaga tersebut."
    ],
    6
   ]
  ],
  "src": [
   ["Audited accounts 2023","https://antikorupsi.org/sites/default/files/dokumen/Laporan_Keuangan_dan_laporan_auditor_independen_ICW%202.pdf"],
   ["Audited accounts 2022","https://antikorupsi.org/sites/default/files/dokumen/Hasil%20Audit%20Laporan%20Keuangan%20ICW%202022.pdf"],
   ["Financial report 2024","https://antikorupsi.org/id/laporan-keuangan-icw-2024"],
   ["Financial report archive","https://antikorupsi.org/en/category/financial-reports"],
   ["ICW information service policy","https://antikorupsi.org/id/article/layanan-informasi"],
   ["Hukumonline on ICW funding","https://www.hukumonline.com/berita/a/icw-tampik-terima-dana-dari-apbn-lt5564408ab73da"],
   ["TI Indonesia accounts 2021","https://ti.or.id/wp-content/uploads/2024/01/Final-Report-TII-31-December-2021.pdf"],
   ["Academic study on ICW's founding","https://core.ac.uk/download/352916336.pdf"],
   ["Republika, 10 September 2021","https://news.republika.co.id/berita/qz7o73436/moeldoko-resmi-laporkan-dua-aktivis-icw-ke-bareskrim"],
   ["Kompas TV on ICW's response","https://www.kompas.tv/nasional/210345/dilaporkan-moeldoko-ke-polisi-terkait-ivermectin-ini-respons-icw?page=all"]
  ],
  "foc": [
   "Exposing corruption, tracking public spending, and pushing anti-corruption reform",
   "Membongkar korupsi, memantau anggaran publik, dan mendorong reformasi antikorupsi"
  ],
  "tot": {"v":14334618460,"y":["2023","2023"],"w":["Receipts from grant makers, per the audited accounts","Penerimaan dari pemberi hibah, menurut laporan audit"],"s":0},
  "cases": [
   {
    "y": 2021,
    "k": "police",
    "h": ["Presidential chief of staff reports two ICW researchers","Kepala Staf Kepresidenan laporkan dua peneliti ICW"],
    "b": [
     "Moeldoko went to the police over an ICW study on ivermectin and rice exports, alleging defamation. His lawyer said the report targeted two researchers, not the organization. ICW said its study never accused him of profiting. We have not located an outcome.",
     "Moeldoko melapor ke polisi atas kajian ICW tentang ivermectin dan ekspor beras dengan tuduhan pencemaran nama baik. Pengacaranya menyebut laporan itu ditujukan kepada dua peneliti, bukan lembaganya. ICW menyatakan kajiannya tidak menuduh Moeldoko mengambil untung. Hasil akhirnya belum kami temukan."
    ],
    "s": [8,9]
   }
  ],
  "logo": 1
 },
 {
  "id": "tii",
  "ab": "TII",
  "name": "Transparency International Indonesia",
  "legal": "Transparency International Indonesia",
  "f": "gov",
  "col": "#005f99",
  "web": "ti.or.id",
  "since": 2000,
  "line": ["The Indonesian chapter of the group behind the Corruption Perceptions Index.","Cabang Indonesia dari organisasi penerbit Indeks Persepsi Korupsi."],
  "facts": [
   [["Founded","Berdiri"],["18 October 2000","18 Oktober 2000"],0],
   [
    ["Legal form","Bentuk hukum"],
    ["Registered under Deed No. 3. The registration code points to a foundation","Terdaftar dengan Akta No. 3. Kode registrasinya menunjukkan yayasan"],
    0
   ],
   [["Secretary general","Sekretaris jenderal"],["Yohanes Danang Widoyoko, per the 2021 accounts","Yohanes Danang Widoyoko, menurut laporan 2021"],0],
   [["Chair of the board","Ketua pengurus"],["Felia Salim, per the 2021 accounts","Felia Salim, menurut laporan 2021"],0],
   [["Chair of supervisors","Ketua pengawas"],["Leonard Simanjuntak, per the 2021 accounts","Leonard Simanjuntak, menurut laporan 2021"],0],
   [["Permanent staff","Pegawai tetap"],["11 at the end of 2021","11 orang pada akhir 2021"],0],
   [["Office","Kantor"],["Pejaten Barat, South Jakarta","Pejaten Barat, Jakarta Selatan"],1],
   [["Total assets, 2021","Total aset, 2021"],["Rp4.9 billion","Rp4,9 miliar"],0]
  ],
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2020",7.07,5.45],["2021",7.85,6.28]],
   "s": 0,
   "note": [
    "Totals are added up from the statement of activities. Both years closed with a surplus of about Rp1.6 billion.",
    "Total dijumlahkan dari laporan aktivitas. Kedua tahun ditutup dengan surplus sekitar Rp1,6 miliar."
   ]
  },
  "prog": [
   [
    ["Political finance","Pendanaan Politik"],
    ["Tracks party funding, the election commission, and decisions in parliament.","Memantau dana partai, penyelenggara pemilu, dan keputusan di parlemen."]
   ],
   [["Public funds research","Riset Dana Publik"],["Studies property tax, social security, and hajj fares.","Meneliti PBB, jaminan sosial, dan ongkos haji."]],
   [
    ["Corporate reporting studies","Kajian Pelaporan Perusahaan"],
    ["Rates how openly companies report on anti-corruption.","Menilai keterbukaan perusahaan dalam pelaporan antikorupsi."]
   ],
   [["Public campaigns","Kampanye Publik"],["Workshops and an anti-corruption film festival.","Lokakarya dan festival film antikorupsi."]]
  ],
  "dt": ["Restricted grants in 2021, in rupiah, as printed in the accounts.","Hibah terikat tahun 2021, dalam rupiah, sesuai laporan keuangan."],
  "donors": [
   ["Australia Indonesia Partnership for Justice","g",1440000000],
   ["Open Society Foundations","f",905258025],
   ["European Climate Foundation","f",902449154],
   ["TI Secretariat","n",873673879],
   ["SANCUSS","p",712336112],
   ["Oxfam","n",697168500],
   ["Eijkman-Oxford Clinical Research Unit","n",296684155],
   ["DFID","g",296215154],
   ["Indonesia Corruption Watch","d",197875000],
   ["TI Australia","n",167097981],
   ["Kurawal Foundation","d",128051500],
   ["HRI","x",126676165,["as printed","sesuai cetakan"]],
   ["Vital Strategies","n",47078000]
  ],
  "ds": 0,
  "ck": [
   [1,["Deed No. 3 and ministry decree cited","Akta No. 3 dan keputusan menteri tercantum"],0],
   [1,["18 October 2000","18 Oktober 2000"],0],
   [0.5,["Latest name located is in the 2021 accounts","Nama terbaru yang ditemukan ada di laporan 2021"],0],
   [0.5,["Full list, but dated 2021","Daftar lengkap, tetapi dari 2021"],0],
   [0.5,["Five supervisors, dated 2021","Lima pengawas, dari 2021"],0],
   [1,["Full accounts for 2021 with 2020 figures","Laporan lengkap 2021 dengan pembanding 2020"],0],
   [0,["Latest located covers 2021","Laporan terbaru yang ditemukan adalah 2021"],0],
   [1,["Auditor's report listed in the accounts","Laporan auditor tercantum dalam laporan keuangan"],0],
   [1,["Every restricted grant named","Semua hibah terikat disebutkan"],0],
   [1,["Rupiah amount for each grant","Nilai rupiah untuk setiap hibah"],0],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["Rp7.3 billion in grants in 2021","Hibah Rp7,3 miliar pada 2021"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [
   [
    [
     "The global movement completed its reaccreditation of the Indonesian chapter in July 2026.",
     "Gerakan global Transparency International menuntaskan reakreditasi cabang Indonesia pada Juli 2026."
    ],
    1
   ]
  ],
  "src": [
   ["Accounts 2021","https://ti.or.id/wp-content/uploads/2024/01/Final-Report-TII-31-December-2021.pdf"],
   ["Transparency International, Indonesia page","https://www.transparency.org/country/IDN"],
   ["Study of corporate reporting, palm oil","https://ti.or.id/wp-content/uploads/2023/03/Laporan-TRAC-Sawit-.pdf"]
  ],
  "foc": [
   "Political finance, corruption research, and integrity in business and public services",
   "Pendanaan politik, riset korupsi, serta integritas bisnis dan layanan publik"
  ],
  "tot": {
   "v": 7336749124,
   "y": ["2021","2021"],
   "w": ["All grants, tied and untied, added up from the accounts","Seluruh hibah terikat dan tidak terikat, dijumlahkan dari laporan keuangan"],
   "s": 0
  },
  "cases": null,
  "logo": 1
 },
 {
  "id": "kontras",
  "ab": "KontraS",
  "name": "KontraS",
  "legal": "Komisi untuk Orang Hilang dan Korban Tindak Kekerasan",
  "f": "law",
  "col": "#2b2b2b",
  "web": "kontras.org",
  "since": 1998,
  "line": ["Set up by Munir and fellow activists to find people who were made to disappear.","Dibentuk Munir dan para aktivis untuk mencari korban penghilangan paksa."],
  "facts": [
   [["Founded","Berdiri"],["20 March 1998","20 Maret 1998"],0],
   [["Founder","Pendiri"],["Munir Said Thalib","Munir Said Thalib"],1],
   [["Legal form","Bentuk hukum"],["Describes itself as a foundation. Deed not located","Menyebut diri sebagai yayasan. Akta belum ditemukan"],2],
   [["Coordinator","Koordinator"],["Dimas Bagus Arya Saputra","Dimas Bagus Arya Saputra"],3],
   [["Chair of the board, 2023 to 2026","Ketua pengurus, 2023 sampai 2026"],["Indria Fernida","Indria Fernida"],3],
   [["Chair of supervisors","Ketua pengawas"],["Ori Rahman","Ori Rahman"],3],
   [["Network","Jaringan"],["Federation with KontraS Aceh, Papua, and North Sumatra since 2004","Federasi dengan KontraS Aceh, Papua, dan Sumatera Utara sejak 2004"],4]
  ],
  "fin": null,
  "prog": [
   [
    ["Enforced disappearances","Penghilangan Paksa"],
    ["Investigates cases and supports the families of victims.","Menginvestigasi kasus dan mendampingi keluarga korban."]
   ],
   [
    ["Ending impunity","Melawan Impunitas"],
    ["A dedicated division pushes for past abuses to be resolved.","Divisi khusus mendorong penyelesaian pelanggaran masa lalu."]
   ],
   [["Victim advocacy","Advokasi Korban"],["Defends victims of serious human rights violations.","Membela korban pelanggaran HAM berat."]]
  ],
  "dt": [
   "KontraS describes the kinds of funding it accepts, on condition that the money comes without ties. Names have not been located.",
   "KontraS menjelaskan jenis dana yang diterima, dengan syarat tidak mengikat. Nama donatur belum ditemukan."
  ],
  "donors": [["Public donations","u"],["Organizations and individuals","u"],["Domestic and foreign donor agencies","u",null,["names not located","nama belum ditemukan"]]],
  "ds": 2,
  "ck": [
   [0.5,["Form stated, deed not located","Bentuk disebut, akta belum ditemukan"],2],
   [1,["20 March 1998","20 Maret 1998"],0],
   [1,["Coordinator named","Nama koordinator tersedia"],3],
   [1,["2023 to 2026 board listed","Pengurus 2023 sampai 2026 tercantum"],3],
   [1,["Supervisory board listed","Dewan pengawas tercantum"],3],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["Kinds of donors described, not named","Jenis donatur dijelaskan, tanpa nama"],2],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["A 20-year history located, no recent annual report","Ada buku 20 tahun, laporan tahunan terbaru belum ditemukan"],0],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["Accepts money only without ties","Hanya menerima dana yang tidak mengikat"],2],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [
   [
    [
     "Wikipedia gives a different chairperson, Galuh Wandita. We follow the organization's own structure page until that is confirmed.",
     "Wikipedia mencantumkan ketua yang berbeda, yaitu Galuh Wandita. Kami memakai halaman struktur resmi sampai ada konfirmasi."
    ],
    1
   ]
  ],
  "src": [
   ["KontraS, 20-year history","https://kontras.org/wp-content/uploads/2023/11/20-tahun-KontraS-2-1.pdf"],
   ["Wikipedia on KontraS","https://en.wikipedia.org/wiki/Commission_for_Missing_Persons_and_Victims_of_Violence"],
   ["PSPD archive, KontraS profile","https://peoplepower21.org/english/38082"],
   ["KontraS structure page","https://backup10juni.kontras.org/en/structure/"],
   ["KontraS on its federation","https://kontras.org/?p=13131"],
   [
    "Hukumonline on the Supreme Court ruling",
    "https://www.hukumonline.com/berita/a/ma-kuatkan-putusan-pn-jakarta-timur-atas-vonis-bebas-haris-fatia-lt66f3f4af92ac4/?page=all"
   ],
   ["Metro TV on the attack","https://www.metrotvnews.com/read/bmRCYEPo-kontras-ungkap-kronologi-penyiraman-air-keras-andrie-yunus"],
   ["Metro TV on the military court ruling","https://www.metrotvnews.com/read/bmRCYDnR-hakim-tegaskan-penyiraman-air-keras-ke-andrie-yunus-bukan-operasi-intelijen"],
   ["Human Rights Watch, 9 September 2026","https://hrw.org/news/2026/09/09/indonesian-military-court-reduces-acid-attack-sentences"]
  ],
  "foc": ["Enforced disappearances, state violence, and justice for past abuses","Penghilangan paksa, kekerasan negara, dan penyelesaian pelanggaran HAM masa lalu"],
  "tot": null,
  "cases": [
   {
    "y": 2026,
    "k": "attack",
    "h": ["Deputy coordinator attacked with acid","Wakil koordinator disiram air keras"],
    "b": [
     "Andrie Yunus was attacked in Central Jakarta on 12 March. A military court convicted four soldiers, with terms from one and a half to three years, and ruled that it was not an intelligence operation. Human Rights Watch reported in September that the sentences were later reduced.",
     "Andrie Yunus diserang di Jakarta Pusat pada 12 Maret. Pengadilan militer menghukum empat prajurit dengan pidana satu setengah hingga tiga tahun dan menyatakan peristiwa itu bukan operasi intelijen. Human Rights Watch melaporkan pada September bahwa hukumannya kemudian dikurangi."
    ],
    "s": [6,7,8]
   },
   {
    "y": 2024,
    "k": "court",
    "h": ["Former coordinator cleared in the Luhut defamation case","Mantan koordinator bebas dalam kasus pencemaran nama baik Luhut"],
    "b": [
     "Fatia Maulidiyanti and Haris Azhar were acquitted in January 2024 of defaming minister Luhut Binsar Pandjaitan. The Supreme Court rejected the prosecutors' appeal in September 2024.",
     "Fatia Maulidiyanti dan Haris Azhar divonis bebas pada Januari 2024 dari tuduhan mencemarkan nama baik Menteri Luhut Binsar Pandjaitan. Mahkamah Agung menolak kasasi jaksa pada September 2024."
    ],
    "s": [5]
   }
  ],
  "logo": 1
 },
 {
  "id": "ylbhi",
  "ab": "YLBHI",
  "name": "Indonesian Legal Aid Foundation",
  "nameId": "Yayasan Lembaga Bantuan Hukum Indonesia",
  "legal": "Yayasan Lembaga Bantuan Hukum Indonesia",
  "f": "law",
  "col": "#9c1c1f",
  "web": "ylbhi.or.id",
  "since": 1970,
  "line": ["The parent body of the LBH offices, giving free legal aid to the poor.","Induk kantor-kantor LBH yang memberi bantuan hukum gratis bagi warga miskin."],
  "facts": [
   [["Legal aid since","Bantuan hukum sejak"],["1970","1970"],0],
   [["Founder","Pendiri"],["Adnan Buyung Nasution","Adnan Buyung Nasution"],1],
   [["Legal form","Bentuk hukum"],["Foundation (yayasan). Deed not located","Yayasan. Akta belum ditemukan"],1],
   [["Chair","Ketua umum"],["Muhammad Isnur","Muhammad Isnur"],2],
   [["Chair of trustees","Ketua pembina"],["Nursyahbani Katjasungkana","Nursyahbani Katjasungkana"],1],
   [["Office","Kantor"],["Jl. Diponegoro 74, Central Jakarta","Jl. Diponegoro 74, Jakarta Pusat"],3]
  ],
  "fin": null,
  "prog": [
   [
    ["Free legal aid","Bantuan Hukum Gratis"],
    ["Represents people who cannot pay for a lawyer, through LBH offices.","Mendampingi warga yang tidak mampu membayar pengacara lewat kantor LBH."]
   ],
   [["Advocacy and networks","Advokasi dan Jaringan"],["Campaigns on law and rights with partner groups.","Kampanye hukum dan hak bersama jaringan."]],
   [["Monitoring reports","Laporan Pemantauan"],["Latest covers the role of the military, 2025 to 2026.","Yang terbaru membahas peran militer, 2025 sampai 2026."]],
   [["Training legal aid lawyers","Kaderisasi"],["Recruits and trains the next public defenders.","Merekrut dan melatih pengabdi bantuan hukum."]]
  ],
  "dt": [
   "Sources of income listed in the 2005 annual report, the most recent list we have located.",
   "Sumber penerimaan dalam laporan tahunan 2005, daftar terbaru yang kami temukan."
  ],
  "donors": [
   ["CIDA","g",null,["Canada, 2005","Kanada, 2005"]],
   ["Partnership (Kemitraan)","d",null,["2005","2005"]],
   ["LDF","n",null,["2005, as printed","2005, sesuai cetakan"]],
   ["Public donations","u"],
   ["Members of the board of trustees","u"]
  ],
  "ds": 4,
  "ck": [
   [0.5,["Foundation, deed not located","Yayasan, akta belum ditemukan"],1],
   [1,["Legal aid since 1970","Bantuan hukum sejak 1970"],0],
   [1,["Chair named in April 2026","Ketua umum disebut pada April 2026"],2],
   [1,["Organization page lists officers","Halaman organisasi memuat pengurus"],1],
   [0.5,["Trustees listed, supervisors not confirmed","Pembina tercantum, pengawas belum dipastikan"],1],
   [0.5,["2005 figures located","Angka tahun 2005 ditemukan"],4],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["The chair says audits are on the website. We have not located the file","Ketua umum menyatakan audit ada di situs. Berkasnya belum kami temukan"],2],
   [0.5,["Named in 2005","Disebutkan pada 2005"],4],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["2005 report located","Laporan 2005 ditemukan"],4],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [
   [
    [
     "YLBHI states that its headquarters building is still an asset of the Jakarta government.",
     "YLBHI menyatakan gedung kantornya masih berstatus aset Pemprov DKI Jakarta."
    ],
    3
   ]
  ],
  "src": [
   ["Hukumonline on YLBHI and state funds","https://www.hukumonline.com/detail.asp?cl=Beritao&id=14777"],
   ["YLBHI organization page","https://ylbhi.or.id/organisasi/"],
   ["RRI, 22 April 2026","https://rri.co.id/berita-lain/2354872/desakan-transparansi-ylbhi-muncul-isnur-tegaskan-keterbukaan"],
   ["YLBHI building renovation proposal","https://ylbhi.or.id/publikasi/proposal-pendanaan-renovasi-gedung-ylbhi-wujudkan-rumah-keadilan-bagi-rakyat-miskin/"],
   ["YLBHI annual report 2005","https://www.ylbhi.or.id/wp-content/uploads/2013/05/20060200_LAPORAN_TAHUN_2005_YLBHI.pdf"],
   ["Tirto on the 2017 attack","https://tirto.id/jejak-advokasi-ylbhi-dan-lbh-jakarta-cwSm"]
  ],
  "foc": ["Free legal aid for the poor, and legal reform","Bantuan hukum gratis bagi warga miskin, dan reformasi hukum"],
  "tot": null,
  "cases": [
   {
    "y": 2026,
    "k": "dispute",
    "h": ["Youth group demands an audit of its funds","Kelompok pemuda menuntut audit dana"],
    "b": [
     "Lingkar Muda Indonesia called for an independent audit, pointing to foreign donors. The chair replied that audited reports are on the website and that he believes someone is behind the protest. We have not located the audit file yet.",
     "Lingkar Muda Indonesia meminta audit independen dan menyoroti donor asing. Ketua umum menjawab bahwa laporan audit tersedia di situs dan menduga ada pihak di balik aksi tersebut. Berkas auditnya belum kami temukan."
    ],
    "s": [2]
   },
   {
    "y": 2017,
    "k": "attack",
    "h": ["Crowd surrounds the office over a 1965 event","Massa mengepung kantor karena acara tentang 1965"],
    "b": [
     "An event on the 1965 to 1966 killings was called off after protests, and the building was damaged by stones on 18 September.",
     "Acara tentang peristiwa 1965 sampai 1966 batal setelah didemo, dan gedungnya rusak akibat lemparan batu pada 18 September."
    ],
    "s": [5]
   }
  ],
  "logo": 1
 },
 {
  "id": "walhi",
  "ab": "WALHI",
  "name": "WALHI",
  "legal": "Wahana Lingkungan Hidup Indonesia",
  "f": "env",
  "col": "#1b6b35",
  "web": "walhi.or.id",
  "since": 1980,
  "line": [
   "A forum of more than 500 environmental groups, and the Indonesian arm of Friends of the Earth.",
   "Forum lebih dari 500 organisasi lingkungan, sekaligus anggota Friends of the Earth di Indonesia."
  ],
  "facts": [
   [["Founded","Berdiri"],["1980","1980"],0],
   [["Legal form","Bentuk hukum"],["Not located yet","Belum ditemukan"],null],
   [["National executive director","Direktur eksekutif nasional"],["Boy Jerry Even Sembiring","Boy Jerry Even Sembiring"],1],
   [["Members","Anggota"],["529 organizations with a vote in 2025","529 organisasi dengan hak suara pada 2025"],2],
   [["Reach","Jangkauan"],["28 provinces, as of 2021","28 provinsi, per 2021"],3],
   [["How leaders are chosen","Pemilihan pimpinan"],["Members vote for the director","Direktur dipilih lewat suara anggota"],2]
  ],
  "fin": null,
  "prog": [
   [
    ["Environmental advocacy","Advokasi Lingkungan"],
    ["Supports communities in conflict with mines, plantations, and projects.","Mendampingi warga yang berkonflik dengan tambang, perkebunan, dan proyek."]
   ],
   [
    ["Yearly environmental review","Tinjauan Lingkungan Hidup"],
    ["A yearly critique of policy and ecological damage.","Kritik tahunan atas kebijakan dan kerusakan ekologis."]
   ],
   [
    ["Carbon and forest monitoring","Pemantauan Karbon dan Hutan"],
    ["Counted 446 fire hotspots in carbon project concessions in 2026.","Mencatat 446 titik panas di konsesi proyek karbon pada 2026."]
   ],
   [["Disaster response","Respons Bencana"],["Raises and hands out public donations after disasters.","Menggalang dan menyalurkan donasi publik setelah bencana."]]
  ],
  "dt": [
   "One public campaign is accounted for in detail. Institutional donors have not been located.",
   "Satu kampanye donasi publik dilaporkan rinci. Donatur lembaga belum ditemukan."
  ],
  "donors": [["Public donations","u",79457734,["906 people, early 2021 disaster appeal","906 orang, donasi bencana awal 2021"]]],
  "ds": 4,
  "ck": [
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["1980","1980"],0],
   [1,["Director named in 2026","Direktur disebut pada 2026"],1],
   [1,["Past and present leaders listed","Daftar pimpinan dari masa ke masa tersedia"],5],
   [0.5,["An elected National Council sits beside the executive","Ada Dewan Nasional terpilih di samping eksekutif"],5],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["Public donors only","Hanya donatur publik"],4],
   [0.5,["One campaign only","Hanya satu kampanye"],4],
   [0.5,["Yearly reports cover the environment, not WALHI's own finances","Laporan tahunan membahas lingkungan, bukan keuangan WALHI"],6],
   [0.5,["One campaign reported in numbers","Satu kampanye dilaporkan dalam angka"],4],
   [0.5,["One campaign only","Hanya satu kampanye"],4],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [[["Its first full annual report for the public came out in 1996.","Laporan tahunan lengkap pertamanya untuk publik terbit pada 1996."],5]],
  "src": [
   ["Altiorem profile","https://altiorem.org/organisation/wahana-lingkungan-hidup-indonesia-walhi/"],
   ["NU Online, August 2026","https://www.nu.or.id/nasional/walhi-dorong-gerakan-pulihkan-indonesia-hentikan-sumber-kerusakan-akui-hak-masyarakat-adat-6Ib7u"],
   ["Mongabay, September 2025","https://mongabay.co.id/2025/09/13/walhi-akan-deklarasi-hari-keadilan-ekologis-di-sumba/"],
   ["Mongabay, September 2021","https://mongabay.co.id/2021/09/28/walhi-masyarakat-sipil-tak-boleh-lagi-disepelekan/"],
   ["WALHI on public donations, 2021","https://www.walhi.or.id/penyaluran-donasi-publik-walhi-untuk-bencana-alam-di-kalimantan-selatan-dan-sulawesi-barat"],
   ["WALHI history","https://www.walhi.or.id/sejarah"],
   ["WALHI annual reports","https://www.walhi.or.id/category/laporan-tahunan?page=1"],
   [
    "WALHI on carbon project hotspots, 2026",
    "https://www.walhi.or.id/en/ribuan-hotspot-di-konsesi-proyek-karbon-dan-proyek-rbp-walhi-desak-audit-skema-rbp-dan-perdagangan-karbon"
   ]
  ],
  "foc": ["Environmental justice, and communities in conflict with mines and plantations","Keadilan lingkungan, dan warga yang berkonflik dengan tambang serta perkebunan"],
  "tot": {
   "v": 79457734,
   "y": ["2021","2021"],
   "w": ["One public disaster appeal only. Total income has not been located","Hanya satu penggalangan donasi bencana. Total penerimaan belum ditemukan"],
   "s": 4
  },
  "cases": null,
  "logo": 1
 },
 {
  "id": "kehati",
  "ab": "KEHATI",
  "name": "KEHATI Foundation",
  "nameId": "Yayasan KEHATI",
  "legal": "Yayasan Keanekaragaman Hayati Indonesia",
  "f": "env",
  "col": "#4a7a12",
  "web": "kehati.or.id",
  "since": 1994,
  "line": ["A grant maker that has passed more than US$200 million to conservation work.","Penyalur hibah yang telah mengelola lebih dari US$200 juta untuk konservasi."],
  "facts": [
   [["Founded","Berdiri"],["12 January 1994","12 Januari 1994"],0],
   [["Early figures","Tokoh pendiri"],["Emil Salim and Koesnadi Hardjasoemantri, among others","Antara lain Emil Salim dan Koesnadi Hardjasoemantri"],1],
   [["Legal form","Bentuk hukum"],["Foundation (yayasan). Deed not located","Yayasan. Akta belum ditemukan"],0],
   [["Executive director","Direktur eksekutif"],["Riki Frindos","Riki Frindos"],2],
   [["Program director","Direktur program"],["Rony Megawanto","Rony Megawanto"],2],
   [["Finance director","Direktur keuangan"],["Indra Gunawan Dian Putra","Indra Gunawan Dian Putra"],2],
   [["Partners funded","Mitra penerima"],["More than 1,500 local organizations","Lebih dari 1.500 lembaga lokal"],3]
  ],
  "fin": null,
  "prog": [
   [
    ["Six program areas","Enam Bidang Program"],
    [
     "Forests, farming, seas, climate and circular economy, sustainable economy, and Biodiversity Warriors.",
     "Kehutanan, pertanian, kelautan, iklim dan ekonomi sirkular, ekonomi berkelanjutan, dan Biodiversity Warriors."
    ]
   ],
   [["TFCA Sumatera and Kalimantan","TFCA Sumatera dan Kalimantan"],["Special grant programs for tropical forests.","Program hibah khusus untuk hutan tropis."]],
   [["Blue Abadi Fund","Blue Abadi Fund"],["A dedicated conservation fund that KEHATI manages.","Dana konservasi khusus yang dikelola KEHATI."]],
   [["Effective marine conservation","Konservasi Laut Efektif"],["Funded by USAID from August 2022.","Didanai USAID sejak Agustus 2022."]]
  ],
  "dt": [
   "KEHATI says its money comes from multilateral and bilateral donors, companies, philanthropy, crowdfunding, and its own endowment.",
   "KEHATI menyatakan dananya berasal dari donor multilateral dan bilateral, swasta, filantropi, urun dana, dan dana abadi."
  ],
  "donors": [
   ["USAID","g",null,["1995 agreement, and marine project from 2022","perjanjian 1995, dan proyek laut sejak 2022"]],
   ["Own endowment fund","u"],
   ["Companies and philanthropy","u",null,["names not yet extracted","nama belum disalin"]]
  ],
  "ds": 3,
  "ck": [
   [0.5,["Foundation, deed not located","Yayasan, akta belum ditemukan"],0],
   [1,["12 January 1994","12 Januari 1994"],0],
   [1,["Executive director named","Direktur eksekutif tercantum"],2],
   [1,["Management page with full biographies","Halaman kepengurusan dengan biografi"],2],
   [0.5,["Governance page exists, supervisor names not confirmed","Halaman kepengurusan ada, nama pengawas belum dipastikan"],2],
   [1,["Audit report printed in the 2020 annual report","Laporan audit dimuat di laporan tahunan 2020"],4],
   [0.5,["2024 annual report posted, its accounts not yet opened","Laporan tahunan 2024 terbit, bagian keuangannya belum kami buka"],5],
   [1,["USAID project audited by an independent firm","Proyek USAID diaudit kantor akuntan independen"],6],
   [1,["USAID named, with the agreement number","USAID disebut, lengkap dengan nomor perjanjian"],6],
   [0.5,["Cumulative total only","Hanya total kumulatif"],3],
   [1,["Posted for 2015 to 2024","Terbit untuk 2015 sampai 2024"],5],
   [1,["Partners and grant value reported","Jumlah mitra dan nilai hibah dilaporkan"],3],
   [0.5,["Lifetime total only","Hanya total kumulatif"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [
   [
    [
     "The USAID inspector general released an independent audit of its marine project in March 2025.",
     "Inspektorat jenderal USAID merilis audit independen atas proyek kelautannya pada Maret 2025."
    ],
    6
   ]
  ],
  "src": [
   [
    "KEHATI on its founding and funds",
    "https://biodiversitywarriors.kehati.or.id/artikel/peringati-hari-migrasi-burung-sedunia-kehati-bersama-accenture-indonesia-lakukan-pengamatan-burung-air/"
   ],
   [
    "KEHATI, Biodiversity Warriors at 10",
    "https://biodiversitywarriors.kehati.or.id/artikel/biodiversity-warriors-kehati-menjaga-keanekaragaman-hayati-indonesia-melalui-semangat-kolaborasi-inovasi-dan-solusi/?lang=en"
   ],
   ["KEHATI management page","https://kehati.or.id/kepengurusan/"],
   [
    "KEHATI on partners and grants",
    "https://biodiversitywarriors.kehati.or.id/siaran-pers/peringati-hari-keanekaragaman-hayati-sedunia-bw-kehati-adakan-pendataan-flora-dan-fauna-perkotaan/"
   ],
   ["KEHATI annual report 2020","https://rhinoresourcecenter.com/wp-content/uploads/2022/09/1663663842.pdf"],
   ["KEHATI reports page","https://kehati.or.id/category/laporan/"],
   ["USAID inspector general, March 2025","https://oig.usaid.gov/sites/default/files/2025-03/5-497-25-023-R_0.pdf"],
   ["Evaluation of the 1995 USAID agreement","https://docs.aiddata.org/ad4/pdfs/usaid-archive/txt/PDABY903.txt"],
   ["KEHATI on its programs","https://biodiversitywarriors.kehati.or.id/siaran-pers/dari-bencana-menuju-pemulihan-harapan-baru-penyelamatan-orangutan-tapanuli/"]
  ],
  "foc": ["Grants for biodiversity, forests, and marine conservation","Hibah untuk keanekaragaman hayati, hutan, dan konservasi laut"],
  "tot": {
   "x": ["More than US$200 million","Lebih dari US$200 juta"],
   "y": ["since 1994","sejak 1994"],
   "w": [
    "Grant money managed over its lifetime, as KEHATI reports it. A yearly figure has not been located",
    "Dana hibah yang dikelola sepanjang berdirinya, menurut KEHATI. Angka tahunan belum ditemukan"
   ],
   "s": 3
  },
  "cases": null,
  "logo": 1
 },
 {
  "id": "wwf",
  "ab": "WWF-ID",
  "name": "WWF Indonesia",
  "legal": "Yayasan World Wildlife Fund Indonesia",
  "f": "env",
  "col": "#1f1f1f",
  "web": "wwf.id",
  "since": null,
  "line": [
   "The national WWF foundation, with audited accounts online for three straight years.",
   "Yayasan WWF di Indonesia, dengan laporan audit daring untuk tiga tahun berturut-turut."
  ],
  "facts": [
   [["Founded","Berdiri"],["Not confirmed yet","Belum dipastikan"],null],
   [["Legal form","Bentuk hukum"],["Foundation with subsidiaries. Deed not located","Yayasan dengan entitas anak. Akta belum ditemukan"],1],
   [["Chief executive","Pimpinan"],["Aditya Bayunanda, per the 2023 report","Aditya Bayunanda, menurut laporan 2023"],3],
   [
    ["Board, 2023 report","Dewan, laporan 2023"],
    [
     "Alexander S. Rusli, Arief T. Surowidjojo, Kemal Azis Stamboel, Kuntoro Mangkusubroto, Shinta W. Kamdani, and Jerry Ng",
     "Alexander S. Rusli, Arief T. Surowidjojo, Kemal Azis Stamboel, Kuntoro Mangkusubroto, Shinta W. Kamdani, dan Jerry Ng"
    ],
    3
   ],
   [["Net assets, June 2025","Aset neto, Juni 2025"],["Rp83.0 billion","Rp83,0 miliar"],0]
  ],
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2024",258.09,247.76],["2025",291.14,281.2]],
   "s": 0,
   "note": [
    "Years end on 30 June. Income includes donations, interest, and other receipts.",
    "Tahun buku berakhir 30 Juni. Penerimaan mencakup donasi, bunga, dan penerimaan lain."
   ]
  },
  "prog": [
   [
    ["Oceans and fisheries","Laut dan Perikanan"],
    ["Reported 11 new marine protected areas in its 2021 report.","Melaporkan 11 kawasan konservasi laut baru dalam laporan 2021."]
   ],
   [["Wildlife","Satwa Liar"],["Works against poaching and habitat loss.","Melawan perburuan dan hilangnya habitat."]],
   [["Forests and freshwater","Hutan dan Air Tawar"],["Conservation across its landscapes, Papua included.","Konservasi di berbagai lanskap, termasuk Papua."]],
   [["Footprint","Jejak Ekologis"],["Pushes business and consumers to use less.","Mendorong dunia usaha dan konsumen mengurangi dampak."]]
  ],
  "dt": [
   "The site runs an individual donor program and posts corporate partnership reports for 2019 to 2021. Names are in those reports and have not been extracted yet.",
   "Situsnya memuat program donatur perorangan dan laporan kemitraan perusahaan 2019 sampai 2021. Nama-namanya ada di laporan tersebut dan belum kami salin."
  ],
  "donors": [["Individual donors","u"],["Corporate partners","u",null,["listed in the 2022 annual report","tercantum di laporan tahunan 2022"]]],
  "ds": 2,
  "ck": [
   [0.5,["Foundation, deed not located","Yayasan, akta belum ditemukan"],1],
   [0,["Not confirmed yet","Belum dipastikan"],null],
   [0.5,["Latest name located is in the 2023 report","Nama terbaru yang ditemukan ada di laporan 2023"],3],
   [1,["Board listed in the 2023 report","Dewan tercantum di laporan 2023"],3],
   [0.5,["Board listed without separate roles","Dewan tercantum tanpa pemisahan peran"],3],
   [1,["2023, 2024, and 2025 posted","Laporan 2023, 2024, dan 2025 terbit"],2],
   [1,["Year to June 2025 posted","Tahun buku hingga Juni 2025 terbit"],0],
   [1,["Labeled audited each year","Berlabel audit setiap tahun"],0],
   [0.5,["Corporate partners listed in a 2022 report","Mitra perusahaan tercantum di laporan 2022"],4],
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["Posted for 2020 to 2024","Terbit untuk 2020 sampai 2024"],5],
   [1,["Conservation results reported","Capaian konservasi dilaporkan"],6],
   [1,["Rp277.4 billion in donations in the year to June 2025","Donasi Rp277,4 miliar hingga Juni 2025"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [
   [
    [
     "The foundation changed its name from The WWF Indonesia Foundation to Yayasan World Wildlife Fund Indonesia.",
     "Yayasan ini berganti nama dari The WWF Indonesia Foundation menjadi Yayasan World Wildlife Fund Indonesia."
    ],
    1
   ],
   [
    [
     "Its net assets rose by about Rp10.3 billion in the year to June 2024, after falling by about Rp2.7 billion the year before.",
     "Aset netonya naik sekitar Rp10,3 miliar pada tahun buku hingga Juni 2024, setelah turun sekitar Rp2,7 miliar setahun sebelumnya."
    ],
    1
   ]
  ],
  "src": [
   ["Audited accounts, year to June 2025","https://www.wwf.id/sites/default/files/2026-01/WWF-Indonesia%3B%20Finance%20Report%20FY2025%20%28Audited%29%20-%20Cover.pdf"],
   ["Audited accounts, year to June 2024","https://wwf.id/sites/default/files/2025-01/WWF-Indonesia%3B%20Finance%20Report%20FY2024%20%28Audited%29.pdf"],
   ["WWF Indonesia, 2025 financial report page","https://wwf.id/en/Financial-Report-FY2025"],
   ["Annual report 2023","https://www.wwf.id/sites/default/files/2026-08/ANNUAL%20REPORT-2023.pdf"],
   ["Annual report 2022","https://wwf.id/sites/default/files/2023-10/ANNUAL%20REPORT_2022.pdf"],
   ["Annual report 2024","https://www.wwf.id/sites/default/files/2026-08/ANNUAL%20REPORT-2024.pdf"],
   ["Annual report 2021","https://wwf.id/sites/default/files/2023-10/ANNUAL%20REPORT_2021.pdf"],
   ["Detik on the ministry's reasons","https://news.detik.com/berita/d-4878457/akhir-cerita-klhk-dengan-wwf-indonesia"],
   ["Mongabay on WWF Indonesia's reply","https://mongabay.co.id/2020/01/31/kala-kementerian-lingkungan-putus-kerja-sama-dengan-wwf-indonesia/"],
   ["JPNN on the ministry's reply","https://www.jpnn.com/news/klhk-wwf-merugikan-reputasinya-sendiri"]
  ],
  "foc": ["Wildlife, forests, oceans, and the footprint of business","Satwa liar, hutan, laut, dan dampak lingkungan dunia usaha"],
  "tot": {
   "v": 277395993000,
   "y": ["year to June 2025","tahun buku hingga Juni 2025"],
   "w": ["Donations, per the audited accounts. The year before was Rp244.9 billion","Donasi, menurut laporan audit. Tahun sebelumnya Rp244,9 miliar"],
   "s": 0
  },
  "cases": [
   {
    "y": 2020,
    "k": "gov",
    "h": ["Environment ministry ends a partnership dating from 1998","Kementerian Lingkungan Hidup akhiri kerja sama sejak 1998"],
    "b": [
     "The ministry said WWF Indonesia had gone beyond the scope of the agreement, breached its principles, and made one-sided claims about field conditions. WWF Indonesia denied any breach and called the decision unilateral. The ministry rejected that and said it had not received progress reports.",
     "Kementerian menilai WWF Indonesia melampaui lingkup perjanjian, melanggar prinsip kerja sama, dan membuat klaim sepihak soal kondisi lapangan. WWF Indonesia membantah adanya pelanggaran dan menyebut keputusan itu sepihak. Kementerian menolak anggapan tersebut dan menyatakan tidak menerima laporan kemajuan."
    ],
    "s": [7,8,9]
   }
  ],
  "logo": 1
 },
 {
  "id": "dd",
  "ab": "DD",
  "name": "Dompet Dhuafa",
  "legal": "Yayasan Dompet Dhuafa Republika",
  "f": "aid",
  "col": "#0a7d3c",
  "web": "dompetdhuafa.org",
  "since": 1993,
  "line": [
   "Began as a newspaper column for the poor, and raised Rp426.5 billion in 2025.",
   "Berawal dari rubrik koran untuk kaum duafa, dan menghimpun Rp426,5 miliar pada 2025."
  ],
  "facts": [
   [["Founded","Berdiri"],["2 July 1993, as a column in Republika","2 Juli 1993, sebagai rubrik di Republika"],0],
   [["Founders","Pendiri"],["Journalists at Republika","Wartawan Republika"],1],
   [["Legal form","Bentuk hukum"],["Foundation since 1994, and a national zakat body (LAZ)","Yayasan sejak 1994, dan Lembaga Amil Zakat (LAZ) nasional"],0],
   [["Chair of trustees","Ketua pembina"],["Parni Hadi, as of 2024","Parni Hadi, per 2024"],11],
   [["Chair","Ketua pengurus"],["Ahmad Juwaini","Ahmad Juwaini"],2],
   [["Deputy chair","Wakil ketua pengurus"],["Herdiansah","Herdiansah"],7],
   [["People helped, 2025","Penerima manfaat, 2025"],["2.83 million","2,83 juta jiwa"],3],
   [["People helped since 1993","Penerima manfaat sejak 1993"],["41.8 million","41,8 juta jiwa"],3]
  ],
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2025",426.52,422.94]],
   "s": 3,
   "note": [
    "Funds raised and funds passed on in 2025. That is 99.2 percent of what was raised, by our own calculation.",
    "Dana terhimpun dan dana tersalur pada 2025. Menurut hitungan kami, penyalurannya 99,2 persen dari dana terhimpun."
   ]
  },
  "prog": [
   [["Education","Pendidikan"],["One of five program pillars.","Salah satu dari lima pilar program."]],
   [["Health","Kesehatan"],["Free clinics, and a hospital built for the poor.","Klinik gratis, dan rumah sakit untuk kaum duafa."]],
   [["Economy","Ekonomi"],["Skills training and small business support.","Pelatihan keterampilan dan dukungan usaha kecil."]],
   [["Disaster relief","Sosial Kebencanaan"],["Emergency aid after disasters.","Bantuan darurat setelah bencana."]],
   [["Faith and culture","Dakwah dan Budaya"],["Religious outreach, and the yearly qurban program.","Dakwah, dan program kurban tahunan."]]
  ],
  "dt": ["Income comes mostly from the public, as zakat, infaq, alms, and waqf.","Dana terutama berasal dari masyarakat, berupa zakat, infak, sedekah, dan wakaf."],
  "donors": [["Public zakat, infaq, alms, and waqf","u",426519076822,["total raised in 2025","total terhimpun pada 2025"]]],
  "ds": 3,
  "ck": [
   [0.5,["Foundation and zakat body, deed not located","Yayasan dan LAZ, akta belum ditemukan"],0],
   [1,["2 July 1993","2 Juli 1993"],0],
   [1,["Chair named in 2026","Ketua pengurus disebut pada 2026"],2],
   [1,["Chair and deputy chair named","Ketua dan wakil ketua disebutkan"],7],
   [0.5,["Supervisory and sharia boards exist, names not extracted","Dewan pengawas dan pengawas syariah ada, nama belum disalin"],0],
   [1,["Audited accounts posted as far back as 1994","Laporan audit terbuka sejak tahun 1994"],4],
   [0.5,["2025 totals released, latest audited file located is 2022","Total 2025 dirilis, berkas audit terbaru yang ditemukan adalah 2022"],5],
   [1,["Unqualified opinions reported every year","Dilaporkan selalu meraih opini WTP"],6],
   [0.5,["Public donors as a group","Donatur publik sebagai kelompok"],3],
   [0.5,["Total only","Hanya total"],3],
   [1,["Yearly performance report, latest in January 2026","Laporan kinerja tahunan, terakhir Januari 2026"],2],
   [1,["Services and people counted","Jumlah layanan dan penerima dihitung"],3],
   [1,["Rp426.5 billion raised in 2025","Terhimpun Rp426,5 miliar pada 2025"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [
   [
    [
     "Its own timeline lists the birth of Aksi Cepat Tanggap (ACT) among its early milestones.",
     "Linimasa resminya mencantumkan lahirnya Aksi Cepat Tanggap (ACT) sebagai salah satu tonggak awal."
    ],
    0
   ],
   [
    [
     "The Ministry of Religious Affairs rated its sharia audit \"very good\" in July 2025.",
     "Kementerian Agama memberi predikat \"sangat baik\" pada audit syariahnya pada Juli 2025."
    ],
    9
   ],
   [["Digital payments made up 77.7 percent of transactions in Ramadan 2026.","Transaksi digital mencapai 77,7 persen dari seluruh transaksi pada Ramadan 2026."],10],
   [["It received the Ramon Magsaysay Award in 2016.","Dompet Dhuafa menerima Ramon Magsaysay Award pada 2016."],1]
  ],
  "src": [
   ["Company profile 2022","https://publikasi.dompetdhuafa.org/wp-content/uploads/2022/11/2022-Comp-Profile-DD-1.pdf"],
   ["Wikipedia on Dompet Dhuafa","https://en.wikipedia.org/wiki/Dompet_Dhuafa"],
   [
    "Public report, January 2026",
    "https://www.dompetdhuafa.org/en/more-than-41-million-people-have-benefited-and-been-empowered-during-dompet-dhuafas-32-years-of-existence/"
   ],
   ["Industry.co.id on 2025 totals","https://www.industry.co.id/read/147404/dompet-dhuafa-perkuat-pemberdayaan-berkelanjutan-untuk-pengentasan-kemiskinan"],
   ["Financial report archive","https://publikasi.dompetdhuafa.org/downloads/laporan-keuangan/"],
   ["Audited accounts 2022","https://publikasi.dompetdhuafa.org/download/laporan-keuangan-audit-dompet-dhuafa-tahun-2022-laz-dan-nazhir-wakaf/"],
   ["Dompet Dhuafa on its audits","https://www.dompetdhuafa.org/kado-istimewa-milad-ke-29-laporan-keuangan-dompet-dhuafa-mendapatkan-anugerah-wtp/"],
   ["Industry.co.id on fundraising awards","https://www.industry.co.id/read/147620/dompet-dhuafa-sabet-enam-penghargaan-di-indonesia-fundraising-award-2025"],
   ["RRI on 2025 totals","https://rri.co.id/jakarta/nasional/2596710/dompet-dhuafa-dorong-ziswaf-entaskan-kemiskinan-global"],
   [
    "Investortrust on the sharia audit",
    "https://investortrust.id/esg/73445/dompet-dhuafa-raih-predikat-sangat-baik-audit-syariah-kemenag-ini-kunci-sukses-kelola-dana-umat"
   ],
   ["Investortrust on Ramadan 2026","https://investortrust.id/esg/97925/lampaui-target-15-penghimpunan-ramadan-1447-h-dompet-dhuafa-melejit-berkat-kekuatan-kolaborasi"],
   ["Dompet Dhuafa on its trustees, 2024","https://www.dompetdhuafa.org/?p=44051"],
   ["Antara, 24 May 2019","https://m.antaranews.com/amp/berita/885482/dirut-dompet-dhuafa-datangi-mabes-polri-bahas-kasus-pemukulan"]
  ],
  "foc": ["Zakat and waqf for the poor, through health, education, and economic programs","Zakat dan wakaf bagi kaum duafa lewat program kesehatan, pendidikan, dan ekonomi"],
  "tot": {"v":426519076822,"y":["2025","2025"],"w":["Zakat, infaq, alms, waqf, and other public donations","Zakat, infak, sedekah, wakaf, dan donasi masyarakat lain"],"s":3},
  "cases": [
   {
    "y": 2026,
    "k": "dispute",
    "h": ["Two versions of the 2025 totals","Dua versi total 2025"],
    "b": [
     "Most reports give Rp426.5 billion raised and Rp422.9 billion passed on. RRI reported Rp426.3 billion and Rp425.9 billion. The audited 2025 file should settle it, but we have not located it.",
     "Sebagian besar laporan menyebut Rp426,5 miliar terhimpun dan Rp422,9 miliar tersalur. RRI melaporkan Rp426,3 miliar dan Rp425,9 miliar. Laporan audit 2025 semestinya memastikan angkanya, tetapi belum kami temukan."
    ],
    "s": [3,8]
   },
   {
    "y": 2019,
    "k": "attack",
    "h": ["Medical team beaten by police during the May unrest","Tim medis dipukul polisi saat kerusuhan Mei"],
    "b": [
     "Dompet Dhuafa said police assaulted three of its medical staff and damaged its vehicles in Central Jakarta on 23 May. Its director met national police headquarters the next day.",
     "Dompet Dhuafa menyatakan polisi menganiaya tiga anggota tim medisnya dan merusak kendaraannya di Jakarta Pusat pada 23 Mei. Direkturnya bertemu Mabes Polri keesokan harinya."
    ],
    "s": [12]
   }
  ],
  "logo": 1
 },
 {
  "id": "smeru",
  "ab": "SMERU",
  "name": "The SMERU Research Institute",
  "legal": "Yayasan SMERU",
  "f": "res",
  "col": "#7a4b00",
  "web": "smeru.or.id",
  "since": 2001,
  "line": ["Poverty researchers who grew out of a crisis project run by the World Bank.","Peneliti kemiskinan yang tumbuh dari proyek krisis kelolaan Bank Dunia."],
  "facts": [
   [["Founded","Berdiri"],["2001, after a project that ran from October 1998","2001, setelah proyek yang berjalan sejak Oktober 1998"],0],
   [
    ["Founders","Pendiri"],
    ["Sudarno Sumarto, Syaikhu Usman, Sri Kusumastuti Rahayu, and Bambang Soelaksono","Sudarno Sumarto, Syaikhu Usman, Sri Kusumastuti Rahayu, dan Bambang Soelaksono"],
    1
   ],
   [["Legal form","Bentuk hukum"],["Foundation (yayasan), Deed No. 21","Yayasan, Akta No. 21"],2],
   [["Director, 2024 to 2029","Direktur, 2024 sampai 2029"],["Widjajanti Isdijoso","Widjajanti Isdijoso"],3],
   [["Deputy directors","Wakil direktur"],["Athia Yumna and Hesti Marsono","Athia Yumna dan Hesti Marsono"],3],
   [["Chair of trustees","Ketua pembina"],["Sudarno Sumarto","Sudarno Sumarto"],4]
  ],
  "fin": null,
  "prog": [
   [["Poverty and inequality","Kemiskinan dan Ketimpangan"],["Studies who is poor, and why.","Meneliti siapa yang miskin, dan mengapa."]],
   [["Monitoring and evaluation","Pemantauan dan Evaluasi"],["Tests whether government programs work.","Menguji apakah program pemerintah berjalan."]],
   [["Policy research","Riset Kebijakan"],["Evidence for national and regional policy.","Bukti untuk kebijakan pusat dan daerah."]],
   [["Policy forums","Forum Kebijakan"],["Runs public discussions such as Forum Kajian Pembangunan.","Mengelola diskusi publik seperti Forum Kajian Pembangunan."]]
  ],
  "dt": [
   "Founding donors. SMERU says more of its income now comes from competitive research grants.",
   "Donatur awal. SMERU menyatakan kini makin banyak dananya berasal dari hibah riset kompetitif."
  ],
  "donors": [
   ["Ford Foundation","f",null,["founding grant","hibah awal"]],
   ["Australian Aid (AusAID)","g",null,["founding grant","hibah awal"]],
   ["DFID","g",null,["founding grant","hibah awal"]]
  ],
  "ds": 5,
  "ck": [
   [1,["Deed No. 21 cited in the 2018 audit","Akta No. 21 tercantum di audit 2018"],2],
   [1,["2001","2001"],0],
   [1,["Director named to 2029","Direktur ditetapkan sampai 2029"],3],
   [1,["Trustees and managers listed","Pembina dan pengurus tercantum"],4],
   [0.5,["Supervisors mentioned, names not confirmed","Pengawas disebut, nama belum dipastikan"],8],
   [1,["Audit files posted","Berkas audit terbuka"],2],
   [0,["Latest located covers 2019","Laporan terbaru yang ditemukan adalah 2019"],6],
   [1,["2018 and 2019 audits located","Audit 2018 dan 2019 ditemukan"],6],
   [1,["Funding page names donors","Halaman pendanaan menyebut nama donatur"],5],
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["Posted up to 2023","Terbit sampai 2023"],7],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "rec": [
   [
    [
     "The file with the 2019 audit records a cash count dated 8 April 2024, more than four years after the year it covers.",
     "Berkas audit 2019 mencatat penghitungan kas tertanggal 8 April 2024, lebih dari empat tahun setelah tahun bukunya."
    ],
    6
   ]
  ],
  "src": [
   ["SMERU history","https://smeru.or.id/en/page/our-history"],
   ["SMERU history, founders","https://smeru.or.id/en/history"],
   ["Audit 2018","https://www.smeru.or.id/sites/default/files/audit/audit_2018.pdf"],
   ["SMERU on its management, July 2024","https://smeru.or.id/en/article/smeru-research-institute-management-extended-second-term-2024%E2%80%932029"],
   ["SMERU legal page","https://www.smeru.or.id/en/legal"],
   ["SMERU funding page","https://www.smeru.or.id/en/ourfunding"],
   ["Audit 2019","https://www.smeru.or.id/sites/default/files/smeru_adt_inding_2019.pdf"],
   ["Annual report 2023","https://smeru.or.id/en/node/4496"],
   ["Annual report 2011","https://smeru.or.id/en/node/742"]
  ],
  "foc": ["Poverty, inequality, and evidence for public policy","Kemiskinan, ketimpangan, dan bukti untuk kebijakan publik"],
  "tot": null,
  "totn": ["Audits are posted, but the figures have not been transcribed yet.","Laporan audit tersedia, tetapi angkanya belum kami salin."],
  "cases": null,
  "logo": 1
 },
 {
  "id": "stc",
  "ab": "Save the Children",
  "name": "Save the Children Indonesia",
  "legal": "Yayasan Save the Children Indonesia",
  "f": "aid",
  "col": "#da291c",
  "web": "savethechildren.or.id",
  "since": 1976,
  "line": [
   "The Indonesian arm of the global child rights charity, with the fullest set of records so far.",
   "Cabang Indonesia dari lembaga hak anak dunia, dengan dokumen terlengkap sejauh ini."
  ],
  "foc": ["Child health, education, and protection, including in emergencies","Kesehatan, pendidikan, dan perlindungan anak, termasuk saat darurat"],
  "facts": [
   [["Working in Indonesia since","Bekerja di Indonesia sejak"],["1976","1976"],0],
   [["Legal form","Bentuk hukum"],["Foundation, renamed in 2021 from Yayasan Sayangi Tunas Cilik","Yayasan, berganti nama pada 2021 dari Yayasan Sayangi Tunas Cilik"],0],
   [["Chief executive","Pimpinan"],["Dessy Kurwiany Ukar","Dessy Kurwiany Ukar"],0],
   [["Chair of trustees","Ketua pembina"],["John Daniel Rembeth","John Daniel Rembeth"],0],
   [["Chair of supervisors","Ketua pengawas"],["Aria Kanaka","Aria Kanaka"],0],
   [["Children reached, 2024","Anak terjangkau, 2024"],["772,583","772.583"],0],
   [["Reach","Jangkauan"],["20 provinces, with 74 partners","20 provinsi, dengan 74 mitra"],0]
  ],
  "tot": {
   "v": 172665077435,
   "y": ["2024","2024"],
   "w": ["Grants, individual donors, and companies, added up from the accounts","Hibah, donatur perorangan, dan perusahaan, dijumlahkan dari laporan keuangan"],
   "s": 0
  },
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2023",185.66,197.04],["2024",173.23,174.01]],
   "s": 0,
   "note": ["Both years ended in deficit, Rp11.4 billion in 2023 and Rp0.8 billion in 2024.","Kedua tahun ditutup defisit, Rp11,4 miliar pada 2023 dan Rp0,8 miliar pada 2024."]
  },
  "prog": [
   [["Healthy start in life","Awal Hidup Sehat"],["Nutrition and health for young children.","Gizi dan kesehatan anak usia dini."]],
   [["Back to school and learning","Kembali Bersekolah"],["The largest grant theme, at 38 percent.","Tema hibah terbesar, yaitu 38 persen."]],
   [["Free from violence","Bebas dari Kekerasan"],["Child protection in homes and communities.","Perlindungan anak di rumah dan masyarakat."]],
   [["Resilient families","Keluarga Tangguh"],["Safety nets and livelihoods.","Jaring pengaman dan penghidupan."]]
  ],
  "dt": [
   "Income by source in 2024, then donors named in the report. Amounts per donor are not listed.",
   "Penerimaan menurut sumber pada 2024, lalu donatur yang disebut dalam laporan. Nilai per donatur tidak dicantumkan."
  ],
  "donors": [
   ["Grants","u",150819291913],
   ["Individual donors","u",21467291321],
   ["Companies","u",378494201],
   ["USAID","g"],
   ["Gates Foundation","f"],
   ["The Power of Nutrition","f"],
   ["Global Affairs Canada","g"],
   ["Australian Government","g"],
   ["GIZ","g"],
   ["UN Women","n"],
   ["LEGO Foundation","f"],
   ["Mars Wrigley","c"],
   ["Cargill","c"],
   ["Mondelez","c"],
   ["Unilever","c"],
   ["Johnson & Johnson","c"],
   ["P&G","c"],
   ["Hyundai Motor","c"],
   ["Accenture","c"],
   ["WWF","n"],
   ["Jhpiego","n"]
  ],
  "ds": 0,
  "ck": [
   [1,["Ministry decree of 2021 cited","Keputusan menteri tahun 2021 tercantum"],0],
   [1,["In Indonesia since 1976","Di Indonesia sejak 1976"],0],
   [1,["Chief executive named in the 2024 report","Pimpinan disebut dalam laporan 2024"],0],
   [1,["Full executive board listed","Dewan pengurus lengkap tercantum"],0],
   [1,["Three supervisors listed","Tiga pengawas tercantum"],0],
   [1,["Printed in the annual report","Dimuat dalam laporan tahunan"],0],
   [1,["2024 accounts posted","Laporan 2024 terbit"],0],
   [1,["Clean opinion dated 12 June 2025","Opini wajar tertanggal 12 Juni 2025"],0],
   [1,["More than 20 donors named","Lebih dari 20 donatur disebutkan"],0],
   [0.5,["By type of donor only","Hanya menurut jenis donatur"],0],
   [1,["Posted for 2019 and 2021 to 2024","Terbit untuk 2019 dan 2021 sampai 2024"],0],
   [1,["981,510 people reached in 2024","981.510 orang terjangkau pada 2024"],0],
   [1,["Rp173.2 billion total income in 2024","Total penerimaan Rp173,2 miliar pada 2024"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "Income from companies fell from Rp2.6 billion in 2023 to Rp0.4 billion in 2024.",
     "Dana dari perusahaan turun dari Rp2,6 miliar pada 2023 menjadi Rp0,4 miliar pada 2024."
    ],
    0
   ]
  ],
  "src": [
   ["Impact and annual report 2024","https://savethechildren.or.id/wp-content/uploads/2025/08/impact-annual-report-2024.pdf"],
   ["Annual report 2023","https://savethechildren.or.id/wp-content/uploads/2024/09/Annual-Report-2023-Yayasan-Save-the-Children-Indonesia.pdf"]
  ],
  "logo": 1
 },
 {
  "id": "greenpeace",
  "ab": "Greenpeace",
  "name": "Greenpeace Indonesia",
  "legal": "Perkumpulan Greenpeace Indonesia",
  "f": "env",
  "col": "#4aa600",
  "web": "greenpeace.org/indonesia",
  "since": 2005,
  "line": ["A campaign group that says it takes no money from governments or companies.","Organisasi kampanye yang menyatakan tidak menerima dana pemerintah maupun perusahaan."],
  "foc": ["Forests, climate, clean energy, and urban pollution campaigns","Kampanye hutan, iklim, energi bersih, dan polusi perkotaan"],
  "facts": [
   [["In Indonesia since","Hadir di Indonesia sejak"],["2005","2005"],0],
   [["Legal form","Bentuk hukum"],["Association (perkumpulan) registered with the law ministry","Perkumpulan yang terdaftar di Kementerian Hukum dan HAM"],3],
   [["Individual donors","Donatur perorangan"],["About 30,000, as of 2010","Sekitar 30.000 orang, per 2010"],2],
   [["Funding rule","Aturan dana"],["No money from governments, political parties, or companies","Tidak menerima dana pemerintah, partai politik, atau perusahaan"],1]
  ],
  "tot": {
   "v": 10200000000,
   "y": ["2010","2010"],
   "w": [
    "Individual donations. Audits up to 2025 are posted, and newer figures have not been transcribed yet",
    "Donasi perorangan. Laporan audit hingga 2025 tersedia, dan angka terbarunya belum kami salin"
   ],
   "s": 2
  },
  "fin": null,
  "prog": [
   [["Forests","Hutan"],["Campaigns on deforestation and land rights, including in Papua.","Kampanye deforestasi dan hak atas tanah, termasuk di Papua."]],
   [["Clean air and cities","Udara Bersih dan Perkotaan"],["Backed the citizen lawsuit over Jakarta's air.","Mendukung gugatan warga atas udara Jakarta."]],
   [["Energy transition","Transisi Energi"],["Pushes renewable power.","Mendorong energi terbarukan."]]
  ],
  "dt": [
   "Greenpeace says it lives on individuals and vetted foundations. The amounts below come from old coverage.",
   "Greenpeace menyatakan hidup dari donasi perorangan dan yayasan yang telah diperiksa. Nilai di bawah berasal dari pemberitaan lama."
  ],
  "donors": [["Individual donors","u",10200000000,["2010","2010"]],["Greenpeace Southeast Asia Foundation","n",1700000000,["2010","2010"]]],
  "ds": 1,
  "ck": [
   [0.5,["Registered association, deed not located","Perkumpulan terdaftar, akta belum ditemukan"],3],
   [1,["In Indonesia since 2005","Di Indonesia sejak 2005"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Audit files posted for 2015 to 2025","Berkas audit terbit untuk 2015 sampai 2025"],1],
   [1,["2025 audit posted","Audit 2025 terbit"],1],
   [1,["Independent auditor each year","Auditor independen setiap tahun"],1],
   [0.5,["Individuals and foundations, few names","Perorangan dan yayasan, sedikit nama"],1],
   [0.5,["Located for 2009 and 2010 only","Hanya ditemukan untuk 2009 dan 2010"],3],
   [1,["Posted on its website","Terbit di situsnya"],1],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0.5,["2010 figure located, newer audits not yet read","Angka 2010 ditemukan, audit terbaru belum dibaca"],2],
   [1,["Refuses state, party, and company money","Menolak dana negara, partai, dan perusahaan"],1],
   [1,["Supporter care line and questions page","Ada layanan donatur dan halaman tanya jawab"],4]
  ],
  "cases": [
   {
    "y": 2012,
    "k": "police",
    "h": ["Student alliance alleges embezzlement","Aliansi mahasiswa menuduh penggelapan dana"],
    "b": [
     "A group opposed to foreign NGOs reported Greenpeace to national police. Greenpeace called it a systematic attempt to discredit it, and ICW's coordinator at the time called the claim contrived. We have not located an outcome.",
     "Kelompok penolak LSM asing melaporkan Greenpeace ke Mabes Polri. Greenpeace menyebutnya upaya sistematis untuk mendiskreditkan, dan koordinator ICW saat itu menilai tudingan tersebut dicari-cari. Hasil akhirnya belum kami temukan."
    ],
    "s": [3]
   },
   {
    "y": 2011,
    "k": "gov",
    "h": ["Home affairs ministry questions its funding","Kemendagri mempersoalkan sumber dananya"],
    "b": [
     "A ministry spokesman said it broke the law on organizations and was not open about its funds. Greenpeace denied being a foreign NGO and said its 2010 accounts had run in Kompas and Republika.",
     "Juru bicara kementerian menyebut Greenpeace melanggar UU Ormas dan tidak terbuka soal dana. Greenpeace membantah sebagai LSM asing dan menyatakan laporan 2010 sudah dimuat di Kompas dan Republika."
    ],
    "s": [2]
   }
  ],
  "rec": [],
  "src": [
   ["Greenpeace Indonesia, questions page","https://www.greenpeace.org/indonesia/pertanyaan-popular-2/"],
   ["Greenpeace Indonesia, annual and audit reports","https://www.greenpeace.org/indonesia/?p=4560"],
   ["Antara on the ministry's claims","https://jatim.antaranews.com/berita/71212/greenpeace-indonesia-bukan-lsm-asing"],
   ["Mongabay, April 2012","https://mongabay.co.id/2012/04/30/icw-tudingan-kepada-greenpeace-dicari-cari/amp/"],
   ["Greenpeace Indonesia, supporter care","https://www.greenpeace.org/indonesia/supporter-care/"]
  ],
  "logo": 1
 },
 {
  "id": "ykan",
  "ab": "YKAN",
  "name": "Yayasan Konservasi Alam Nusantara",
  "legal": "Yayasan Konservasi Alam Nusantara",
  "f": "env",
  "col": "#1c95d4",
  "web": "ykan.or.id",
  "since": 2014,
  "line": [
   "Took over the work of The Nature Conservancy when it left Indonesia in 2020.",
   "Melanjutkan kerja The Nature Conservancy setelah lembaga itu keluar dari Indonesia pada 2020."
  ],
  "foc": ["Science-based conservation of forests, mangroves, and fisheries","Konservasi hutan, mangrove, dan perikanan berbasis sains"],
  "facts": [
   [["Founded","Berdiri"],["2014","2014"],1],
   [["Legal form","Bentuk hukum"],["Foundation (yayasan). Deed not located","Yayasan. Akta belum ditemukan"],1],
   [["Executive director","Direktur eksekutif"],["Herlina Hartanto","Herlina Hartanto"],0],
   [
    ["Trustees","Pembina"],
    ["Shanti L. Poesposoetjipto, William McGoldrick, and Gondan P. Renosari","Shanti L. Poesposoetjipto, William McGoldrick, dan Gondan P. Renosari"],
    0
   ],
   [["Supervisors","Pengawas"],["Five, including Wiratno and Arif P. Rachmat","Lima orang, termasuk Wiratno dan Arif P. Rachmat"],0],
   [["Individual donors","Donatur perorangan"],["More than 13,000 from 2020 to 2025","Lebih dari 13.000 orang, 2020 sampai 2025"],0]
  ],
  "tot": {
   "v": 298986545000,
   "y": ["year to June 2025","tahun buku hingga Juni 2025"],
   "w": ["Total income. The report does not split it by donor","Total penerimaan. Laporannya tidak merinci per donatur"],
   "s": 0
  },
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2024",232.12,236.47],["2025",298.99,269.62]],
   "s": 0,
   "note": ["Years end on 30 June. The 2025 surplus was Rp29.4 billion.","Tahun buku berakhir 30 Juni. Surplus 2025 sebesar Rp29,4 miliar."]
  },
  "prog": [
   [["Forests and land","Hutan dan Lahan"],["Sustainable forestry, peatland, and palm oil.","Kehutanan lestari, gambut, dan kelapa sawit."]],
   [["Ocean and fisheries","Laut dan Perikanan"],["Fisheries management and marine protected areas.","Pengelolaan perikanan dan kawasan konservasi laut."]],
   [["Community conservation","Konservasi Berbasis Masyarakat"],["Helps villages win rights over customary forest.","Membantu desa memperoleh hak atas hutan adat."]],
   [["Conservation finance","Pembiayaan Konservasi"],["KORALESTARI, backed by the Global Fund for Coral Reefs.","KORALESTARI, didukung Global Fund for Coral Reefs."]]
  ],
  "dt": ["Funders and partners behind its main programs, as named in the 2025 report.","Pendana dan mitra program utamanya, sesuai laporan 2025."],
  "donors": [
   ["US Government","g"],
   ["Government of Indonesia","d"],
   ["The Nature Conservancy","n"],
   ["Conservation International","n"],
   ["Global Fund for Coral Reefs","n"],
   ["Individual donors","u"]
  ],
  "ds": 0,
  "ck": [
   [0.5,["Foundation, deed not located","Yayasan, akta belum ditemukan"],1],
   [1,["2014","2014"],1],
   [1,["Executive director named","Direktur eksekutif tercantum"],0],
   [1,["Board and management listed","Pengurus dan manajemen tercantum"],0],
   [1,["Five supervisors listed","Lima pengawas tercantum"],0],
   [1,["Printed in the annual report","Dimuat dalam laporan tahunan"],0],
   [1,["Year to June 2025","Tahun buku hingga Juni 2025"],0],
   [0.5,["Statements shown, auditor not named in the text we read","Laporan dimuat, nama auditor tidak ada dalam teks yang kami baca"],0],
   [1,["Main funders named","Pendana utama disebutkan"],0],
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["Posted for 2021 to 2025","Terbit untuk 2021 sampai 2025"],2],
   [1,["Hectares, villages, and people counted","Luas, desa, dan penerima manfaat dihitung"],0],
   [1,["Rp299.0 billion total income","Total penerimaan Rp299,0 miliar"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "Its partnership page lists APP Sinar Mas, a pulp and paper group, as a conservation partner.",
     "Halaman kemitraannya mencantumkan APP Sinar Mas, grup pulp dan kertas, sebagai mitra konservasi."
    ],
    3
   ],
   [
    ["Income grew by 29 percent in the year to June 2025, by our calculation.","Menurut hitungan kami, penerimaannya naik 29 persen pada tahun buku hingga Juni 2025."],
    0
   ]
  ],
  "src": [
   [
    "Annual report, year to June 2025",
    "https://www.ykan.or.id/content/dam/tnc/nature/en/documents/ykan/laporan-kuartal-dan-tahunan-ykan/ID-YKAN-Annual-Report-FY25--.pdf"
   ],
   ["YKAN history","https://www.ykan.or.id/en/about-us/history-of-ykan/"],
   ["YKAN documents page","https://www.ykan.or.id/id/publikasi/dokumen-ykan/"],
   ["YKAN partnerships","https://www.ykan.or.id/en/partnerships/"]
  ],
  "logo": 1
 },
 {
  "id": "hi",
  "ab": "Human Initiative",
  "name": "Human Initiative",
  "legal": "Yayasan Pos Keadilan Peduli Ummat \"Human Initiative\"",
  "f": "aid",
  "col": "#238fd1",
  "web": "human-initiative.org",
  "since": 1999,
  "line": ["Formerly PKPU, born from relief work during the Ambon conflict.","Dahulu PKPU, lahir dari aksi kemanusiaan saat konflik Ambon."],
  "foc": ["Disaster relief, community empowerment, and qurban distribution","Bantuan bencana, pemberdayaan masyarakat, dan penyaluran kurban"],
  "facts": [
   [["Founded","Berdiri"],["10 December 1999","10 Desember 1999"],1],
   [["Legal form","Bentuk hukum"],["Foundation approved by the law ministry","Yayasan yang disahkan Kementerian Hukum dan HAM"],1],
   [["President director","Presiden direktur"],["Tomy Hendrajati, per the 2020 report","Tomy Hendrajati, menurut laporan 2020"],2],
   [["United Nations status","Status di PBB"],["Special consultative status since 2008","Status konsultatif khusus sejak 2008"],4],
   [["Total assets, 2023","Total aset, 2023"],["Rp42.7 billion","Rp42,7 miliar"],0]
  ],
  "tot": {
   "v": 202238452162,
   "y": ["2023","2023"],
   "w": [
    "All donation lines in the audited accounts. Total for 2022 was Rp222.7 billion including other income",
    "Seluruh pos donasi dalam laporan audit. Total 2022 sebesar Rp222,7 miliar termasuk pendapatan lain"
   ],
   "s": 0
  },
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2022",222.65,219.91],["2023",202.5,201.65]],
   "s": 0,
   "note": ["Newer audits for 2024 and 2025 are posted and have not been transcribed yet.","Audit 2024 dan 2025 sudah terbit dan belum kami salin."]
  },
  "prog": [
   [["Humanitarian response","Respons Kemanusiaan"],["Disaster and conflict relief.","Bantuan bencana dan konflik."]],
   [["Community empowerment","Pemberdayaan Masyarakat"],["Uses public, corporate, and institutional funds.","Memakai dana masyarakat, perusahaan, dan lembaga."]],
   [["Qurban","Kurban"],["Rp36.7 billion raised for it in 2023.","Menghimpun Rp36,7 miliar pada 2023."]]
  ],
  "dt": ["Donations by type in 2023. Individual names are not listed.","Donasi menurut jenis pada 2023. Nama donatur tidak dicantumkan."],
  "donors": [
   ["Institutional social donations","u",129367645452],
   ["Qurban donations","u",36704090322],
   ["Humanitarian donations","u",32359870625],
   ["General donations","u",3658587085],
   ["Public facilities fund","u",148258678]
  ],
  "ds": 0,
  "ck": [
   [0.5,["Foundation, deed number not located","Yayasan, nomor akta belum ditemukan"],1],
   [1,["10 December 1999","10 Desember 1999"],1],
   [0.5,["Latest name located is from 2020","Nama terbaru yang ditemukan dari 2020"],2],
   [0.5,["Names located for earlier years","Nama pengurus ditemukan untuk tahun-tahun lama"],5],
   [0.5,["Supervisors exist, names not extracted","Dewan pengawas ada, nama belum disalin"],0],
   [1,["Posted for every year from 2012","Terbit setiap tahun sejak 2012"],3],
   [1,["2024 and 2025 audits posted","Audit 2024 dan 2025 terbit"],3],
   [1,["Clean opinion from KAP Ahmad Raharjo Utomo","Opini wajar dari KAP Ahmad Raharjo Utomo"],0],
   [0.5,["Types of donors only","Hanya jenis donatur"],0],
   [0.5,["By type of donation","Menurut jenis donasi"],0],
   [1,["2019 and 2020 reports located","Laporan 2019 dan 2020 ditemukan"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Rp202.5 billion total in 2023","Total Rp202,5 miliar pada 2023"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "One page on its website gives 2001 as the founding year, while its annual reports say 1999.",
     "Salah satu halaman situsnya menyebut berdiri pada 2001, sedangkan laporan tahunannya menyebut 1999."
    ],
    4
   ]
  ],
  "src": [
   ["Audited accounts 2023","https://human-initiative.org/wp-content/uploads/2024/08/LAPORAN-KEUANGAN-HI-2023-Audited.pdf"],
   ["Annual report 2019","https://human-initiative.org/wp-content/uploads/2021/03/Annual-Report-HI-2019_Final_compressed.pdf"],
   ["Annual report 2020","https://human-initiative.org/wp-content/uploads/2022/02/Annual-Report-Human-Initiative-2020-compress.pdf"],
   ["Financial reports page","https://human-initiative.org/public-reports/financial/"],
   ["Human Initiative, Ramadan page","https://human-initiative.org/ramadan/?lang=en"],
   ["PKPU Human Initiative profile","https://human-initiative.org/wp-content/uploads/2018/05/profile-pkpu-human-initiative.pdf"]
  ],
  "logo": 1
 },
 {
  "id": "wvi",
  "ab": "WVI",
  "name": "Wahana Visi Indonesia",
  "legal": "Yayasan Wahana Visi Indonesia",
  "f": "aid",
  "col": "#ff6600",
  "web": "wahanavisi.org",
  "since": null,
  "line": ["World Vision's partner in Indonesia, working with children in 15 provinces.","Mitra World Vision di Indonesia, bekerja untuk anak-anak di 15 provinsi."],
  "foc": ["Child welfare, through health, education, protection, and family income","Kesejahteraan anak lewat kesehatan, pendidikan, perlindungan, dan ekonomi keluarga"],
  "facts": [
   [
    ["Active since","Aktif sejak"],
    ["1960, as part of World Vision. Foundation date not located","1960, sebagai bagian dari World Vision. Tanggal pendirian yayasan belum ditemukan"],
    1
   ],
   [["Legal form","Bentuk hukum"],["Foundation (yayasan). Deed not located","Yayasan. Akta belum ditemukan"],3],
   [["National director","Direktur nasional"],["Doseba T. Sinay, per older reports","Doseba T. Sinay, menurut laporan lama"],0],
   [["People helped, 2022","Penerima manfaat, 2022"],["1,167,779","1.167.779 orang"],2],
   [
    ["Where money comes from, 2022","Asal dana, 2022"],
    ["76 percent international partnership, 24 percent local donors","76 persen kemitraan internasional, 24 persen donor lokal"],
    2
   ]
  ],
  "tot": {
   "v": 163447298100,
   "y": ["2015","2015"],
   "w": [
    "Total funding, 82 percent of it international. Newer reports are posted and have not been transcribed yet",
    "Total dana, 82 persen di antaranya internasional. Laporan terbaru tersedia dan belum kami salin"
   ],
   "s": 0
  },
  "fin": null,
  "prog": [
   [["Community development","Pengembangan Masyarakat"],["63 area programs, as of 2022.","63 area program, per 2022."]],
   [["Health and nutrition","Kesehatan dan Gizi"],["Child nutrition, clean water, and sanitation.","Gizi anak, air bersih, dan sanitasi."]],
   [["Child protection","Perlindungan Anak"],["Advocacy on the sexual violence law.","Advokasi UU Tindak Pidana Kekerasan Seksual."]],
   [["Emergency response","Tanggap Darurat"],["Relief after disasters.","Bantuan setelah bencana."]]
  ],
  "dt": ["Funding in 2015, and a government donor named in audits.","Dana pada 2015, dan donor pemerintah yang disebut dalam audit."],
  "donors": [
   ["International partnership","u",134730588247,["2015","2015"]],
   ["Local donors","u",28716709852,["2015","2015"]],
   ["USAID","g",null,["Kolaborasi project, to April 2025","proyek Kolaborasi, hingga April 2025"]]
  ],
  "ds": 0,
  "ck": [
   [0.5,["Foundation, deed not located","Yayasan, akta belum ditemukan"],3],
   [0.5,["1960 for World Vision, foundation date not located","1960 untuk World Vision, tanggal yayasan belum ditemukan"],1],
   [0.5,["Name located is from older reports","Nama yang ditemukan dari laporan lama"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Financial report section on its website","Ada bagian laporan keuangan di situsnya"],5],
   [0.5,["2024 annual report listed, accounts not yet opened","Laporan tahunan 2024 tercantum, laporan keuangannya belum dibuka"],1],
   [1,["USAID money audited to April 2025","Dana USAID diaudit hingga April 2025"],4],
   [0.5,["USAID named, others by type","USAID disebut, lainnya menurut jenis"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Posted up to 2024","Terbit sampai 2024"],1],
   [1,["People, villages, and provinces counted","Penerima, desa, dan provinsi dihitung"],2],
   [0.5,["2015 figure located","Angka 2015 ditemukan"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "The audit firm found its USAID spending fairly presented for October 2024 to April 2025.",
     "Kantor audit menilai belanja dana USAID-nya disajikan wajar untuk Oktober 2024 sampai April 2025."
    ],
    4
   ]
  ],
  "src": [
   ["Annual report 2015","https://wahanavisi.org/userfiles/annualreport/file/Annual_Report_WVI_lores.pdf"],
   ["WVI philanthropy page","https://wahanavisi.org/en/philanthropy"],
   ["Annual report 2022","https://eproc.wahanavisi.org/userfiles/post/23022263F5B73D5B68A_LGID.pdf"],
   ["USAID inspector general, 2025","https://oig.usaid.gov/sites/default/files/2025-06/5-497-25-045-R.pdf"],
   ["USAID inspector general, December 2025","https://www.oversight.gov/sites/default/files/documents/reports/2025-12/5-497-26-004-R.pdf"],
   ["WVI annual and financial reports page","https://wahanavisi.org/en/about-wvi/annual-report"]
  ],
  "logo": 1
 },
 {
  "id": "csis",
  "ab": "CSIS",
  "name": "CSIS Indonesia",
  "legal": "Centre for Strategic and International Studies",
  "f": "res",
  "col": "#5d4b46",
  "web": "csis.or.id",
  "since": 1971,
  "line": ["One of the country's oldest think tanks, funded in part by its own endowment.","Salah satu lembaga pemikir tertua, sebagian didanai dana abadi sendiri."],
  "foc": ["Foreign policy, economics, and domestic politics research","Riset hubungan internasional, ekonomi, dan politik dalam negeri"],
  "facts": [
   [["Founded","Berdiri"],["1 September 1971","1 September 1971"],0],
   [["Legal form","Bentuk hukum"],["Run through the CSIS Foundation. Deed not located","Dikelola melalui Yayasan CSIS. Akta belum ditemukan"],2],
   [["Executive director","Direktur eksekutif"],["Yose Rizal Damuri","Yose Rizal Damuri"],1],
   [["Deputy executive director","Wakil direktur eksekutif"],["Medelina K. Hendytio","Medelina K. Hendytio"],1],
   [["Vice chair of trustees","Wakil ketua pembina"],["Jusuf Wanandi","Jusuf Wanandi"],2]
  ],
  "tot": null,
  "fin": null,
  "prog": [
   [["Economics","Ekonomi"],["Trade, green finance, and digital skills.","Perdagangan, pembiayaan hijau, dan keterampilan digital."]],
   [["International relations","Hubungan Internasional"],["Dialogues with partners across the region.","Dialog dengan mitra di kawasan."]],
   [
    ["Politics and social change","Politik dan Perubahan Sosial"],
    ["Includes hate speech and violence data dashboards.","Termasuk dasbor data ujaran kebencian dan kekerasan."]
   ]
  ],
  "dt": [
   "CSIS says it lives partly on an endowment, and seeks support from foundations, multilateral bodies, and donor institutions. Names have not been located.",
   "CSIS menyatakan sebagian dananya berasal dari dana abadi, serta mencari dukungan yayasan, lembaga multilateral, dan donor. Nama donatur belum ditemukan."
  ],
  "donors": [["Own endowment fund","u"],["Foundations, multilateral bodies, and donor institutions","u",null,["names not located","nama belum ditemukan"]]],
  "ds": 0,
  "ck": [
   [0.5,["Foundation mentioned, deed not located","Yayasan disebut, akta belum ditemukan"],2],
   [1,["1 September 1971","1 September 1971"],0],
   [1,["Executive director named","Direktur eksekutif tercantum"],1],
   [1,["Executive board page","Ada halaman dewan direksi"],1],
   [0.5,["Trustees exist, full list not located","Dewan pembina ada, daftar lengkap belum ditemukan"],2],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["Kinds of donors described","Jenis donatur dijelaskan"],0],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": [
   {
    "y": 1971,
    "k": "history",
    "h": ["Founded with help from two Soeharto aides","Berdiri dengan dukungan dua asisten Soeharto"],
    "b": [
     "CSIS's own history says it had the support of Ali Moertopo and Soedjono Hoemardani, then personal assistants to the president, and that a foundation was set up to raise its funds.",
     "Sejarah resmi CSIS menyebut dukungan Ali Moertopo dan Soedjono Hoemardani, saat itu asisten pribadi presiden, serta yayasan yang dibentuk untuk menghimpun dananya."
    ],
    "s": [0]
   }
  ],
  "rec": [],
  "src": [
   ["About CSIS","https://www.csis.or.id/about-us/"],
   ["CSIS executive board","https://www.csis.or.id/boards-of-executive-directors/"],
   ["CSIS on Jusuf Wanandi","https://mail.csis.or.id/profiles/jusuf-wanandi"]
  ],
  "logo": 1
 },
 {
  "id": "rz",
  "ab": "Rumah Zakat",
  "name": "Rumah Zakat",
  "legal": "Rumah Zakat",
  "f": "aid",
  "col": "#eb5f18",
  "web": "rumahzakat.org",
  "since": 1998,
  "line": ["A zakat body that reports 19 clean audits in a row.","Lembaga zakat yang melaporkan 19 kali berturut-turut meraih opini WTP."],
  "foc": ["Collecting zakat and turning it into village and family programs","Menghimpun zakat dan menyalurkannya lewat program desa dan keluarga"],
  "facts": [
   [["Founded","Berdiri"],["2 July 1998, as Dompet Sosial Ummul Quro","2 Juli 1998, sebagai Dompet Sosial Ummul Quro"],2],
   [
    ["Sharia audit, 2025","Audit syariah, 2025"],
    ["Rated \"very good\" by the Ministry of Religious Affairs, scoring 83.82","Predikat \"sangat baik\" dari Kementerian Agama, dengan nilai 83,82"],
    0
   ],
   [["Financial audit","Audit keuangan"],["Reports 19 unqualified opinions in a row","Melaporkan 19 kali berturut-turut opini WTP"],1],
   [["Oversight","Pengawasan"],["Has a certified sharia supervisory board","Memiliki dewan pengawas syariah bersertifikat"],1],
   [["People helped, to 2025","Penerima manfaat, hingga 2025"],["1,896,896","1.896.896"],2]
  ],
  "tot": null,
  "totn": [
   "Only money handed out has been located: Rp347.7 billion on its home page. Money received has not.",
   "Baru dana tersalur yang ditemukan, yaitu Rp347,7 miliar di beranda situsnya. Dana terhimpun belum ditemukan."
  ],
  "fin": null,
  "prog": [],
  "dt": ["Zakat, infaq, and alms from the public. Figures have not been checked yet.","Zakat, infak, dan sedekah dari masyarakat. Angkanya belum diperiksa."],
  "donors": [["Public zakat, infaq, and alms","u"]],
  "ds": 1,
  "ck": [
   [0.5,["National zakat body, deed not located","Lembaga zakat nasional, akta belum ditemukan"],2],
   [1,["2 July 1998","2 Juli 1998"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0.5,["Sharia board exists, names not checked","Dewan pengawas syariah ada, nama belum diperiksa"],1],
   [0.5,["Audit result announced, file not opened","Hasil audit diumumkan, berkas belum dibuka"],1],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["19 unqualified opinions reported","Melaporkan 19 opini WTP"],1],
   [0.5,["Public donors as a group","Donatur masyarakat secara umum"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["2025 annual report posted","Laporan tahunan 2025 terbit"],3],
   [1,["People helped counted","Penerima manfaat dihitung"],3],
   [0.5,["Money handed out located, money received not","Dana tersalur ditemukan, dana terhimpun belum"],4],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [],
  "src": [
   ["Rumah Zakat on its 2025 sharia audit","https://www.rumahzakat.org/audit-syariah-rumah-zakat-2025/"],
   ["Rumah Zakat on its audits","https://www.rumahzakat.org/rumah-zakat-raih-wtp-19-kali-berturut-turut/"],
   ["Rumah Zakat, about page","https://www.rumahzakat.org/tentang-kami/"],
   ["Rumah Zakat, annual report 2025","https://www.rumahzakat.org/id/annual-report"],
   ["Rumah Zakat, home page","https://www.rumahzakat.org/home/"]
  ],
  "logo": 1
 },
 {
  "id": "lazismu",
  "ab": "LAZISMU",
  "name": "LAZISMU",
  "legal": "Lembaga Amil Zakat, Infak, dan Sedekah Muhammadiyah",
  "f": "aid",
  "col": "#e48c00",
  "web": "lazismu.org",
  "since": 2002,
  "line": ["The national zakat arm of Muhammadiyah.","Lembaga zakat nasional milik Muhammadiyah."],
  "foc": ["Zakat, infaq, and alms for education, health, and the economy of the poor","Zakat, infak, dan sedekah untuk pendidikan, kesehatan, dan ekonomi warga miskin"],
  "facts": [
   [["Founded","Berdiri"],["2002, by the Muhammadiyah central board","2002, oleh PP Muhammadiyah"],0],
   [
    ["Legal basis","Dasar hukum"],
    ["Ministry decree 457 of 2002, renewed by decree 333 of 2015","SK Menteri Agama No. 457 tahun 2002, diperbarui dengan KMA No. 333 tahun 2015"],
    0
   ],
   [["Chair of the board","Ketua pengurus"],["Ahmad Imam Mujadid Rais, as of November 2024","Ahmad Imam Mujadid Rais, per November 2024"],1],
   [
    ["Sharia audit","Audit syariah"],
    ["Carried out by the ministry in July 2026 to renew its license","Dilakukan Kementerian Agama pada Juli 2026 untuk perpanjangan izin"],
    2
   ]
  ],
  "tot": {
   "v": 827690000000,
   "y": ["announced November 2026","diumumkan November 2026"],
   "w": [
    "Zakat, infaq, and alms raised nationwide, including regional offices. The exact period is not stated",
    "Zakat, infak, dan sedekah secara nasional, termasuk kantor daerah. Periode persisnya tidak disebutkan"
   ],
   "s": 5
  },
  "fin": null,
  "prog": [],
  "dt": [
   "Zakat, infaq, and alms from Muhammadiyah members and the public. Figures have not been checked yet.",
   "Zakat, infak, dan sedekah dari warga Muhammadiyah dan masyarakat. Angkanya belum diperiksa."
  ],
  "donors": [["Public zakat, infaq, and alms","u"]],
  "ds": 0,
  "ck": [
   [1,["Ministry decrees cited","Keputusan menteri tercantum"],0],
   [1,["2002","2002"],0],
   [1,["Chair named in 2024","Ketua disebut pada 2024"],1],
   [0.5,["Board exists, full list not checked","Pengurus ada, daftar lengkap belum diperiksa"],4],
   [0.5,["Supervisors and a sharia board exist","Badan pengawas dan dewan syariah ada"],4],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0.5,["Unqualified opinion for 2018 located","Opini WTP untuk 2018 ditemukan"],3],
   [0.5,["Public donors as a group","Donatur masyarakat secara umum"],5],
   [0.5,["Total only","Hanya total"],5],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Rp827.7 billion raised nationwide","Terhimpun Rp827,7 miliar secara nasional"],5],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "It reported Rp582 billion raised by September 2025, and aims for Rp1 trillion in 2027.",
     "Hingga September 2025 terhimpun Rp582 miliar, dan targetnya Rp1 triliun pada 2027."
    ],
    6
   ]
  ],
  "src": [
   ["About LAZISMU","https://lazismu.org/tentang/"],
   ["LAZISMU, November 2024","https://lazismu.org/2024/11/30/peran-vital-pelatihan-dps-melengkapi-rangkaian-acara-rakernas-lazismu-2025/"],
   ["LAZISMU on the 2026 sharia audit","https://lazismu.org/2026/07/08/tingkatkan-akuntabilitas-dana-umat-lazismu-melaksanakan-audit-syariah-bersama-kemenag/"],
   ["LAZISMU on its 2018 audit","https://lazismu.org/2025/05/05/lazismu-raih-predikat-wtp-1385/"],
   ["LAZISMU strategic plan 2021 to 2025","https://cdn.lazismu.org/h58BbZwVQrd2t57untd2zUGQEXynPw3VI26BA6bv.pdf"],
   ["LAZISMU, November 2026 summit","https://lazismu.org/2026/11/06/pemerintah-apresiasi-peran-lazismu-dorong-sinergi-transparans-dan-inklusif-di-mzs-2026/"],
   ["LAZISMU, 2026 work meeting","https://lazismu.org/2025/11/09/lazismu-targetkan-penghimpunan-rp-801-miliar-di-rakernas-2026-kalimantan-selatan/"]
  ],
  "logo": 1
 },
 {
  "id": "amnesty",
  "ab": "Amnesty",
  "name": "Amnesty International Indonesia",
  "legal": "Amnesty International Indonesia",
  "f": "law",
  "col": "#c9c900",
  "web": "amnesty.id",
  "since": 2017,
  "line": [
   "The Indonesian office of the global human rights movement, led by a former KontraS coordinator.",
   "Kantor Indonesia dari gerakan HAM global, dipimpin mantan koordinator KontraS."
  ],
  "foc": ["Freedom of expression, Papua, the death penalty, and abuses by security forces","Kebebasan berekspresi, Papua, hukuman mati, dan pelanggaran oleh aparat"],
  "facts": [
   [["Office opened","Kantor dibuka"],["December 2017","Desember 2017"],0],
   [["Executive director","Direktur eksekutif"],["Usman Hamid","Usman Hamid"],1],
   [["Chair of the board","Ketua dewan pengurus"],["Marzuki Darusman, as of June 2025","Marzuki Darusman, per Juni 2025"],3]
  ],
  "tot": null,
  "fin": null,
  "prog": [
   [["Campaigns","Kampanye"],["Against the death penalty and discrimination.","Menentang hukuman mati dan diskriminasi."]],
   [["Research","Riset"],["Its first year produced a report on 69 cases.","Tahun pertamanya menghasilkan laporan tentang 69 kasus."]]
  ],
  "dt": [
   "Amnesty says it is paid for by members and public donations, and is independent of governments. No Indonesian donor list or total has been located.",
   "Amnesty menyatakan dibiayai keanggotaan dan donasi masyarakat serta independen dari pemerintah. Daftar donatur dan totalnya di Indonesia belum ditemukan."
  ],
  "donors": [["Members and public donations","u"]],
  "ds": 4,
  "ck": [
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["December 2017","Desember 2017"],0],
   [1,["Executive director named","Direktur eksekutif tercantum"],1],
   [0.5,["Chair named, other members not extracted","Ketua disebutkan, anggota lain belum disalin"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["Members and public donors as a group","Anggota dan donatur masyarakat secara umum"],4],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["Yearly reports cover human rights, not its own finances","Laporan tahunannya membahas HAM, bukan keuangannya sendiri"],4],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [1,["Independent of governments, paid for by members and the public","Independen dari pemerintah, dibiayai anggota dan masyarakat"],4],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": [
   {
    "y": 2026,
    "k": "attack",
    "h": ["Director says he is targeted by the military","Direktur menyatakan menjadi sasaran militer"],
    "b": [
     "Usman Hamid wrote in October 2026 that he faces harassment and intimidation because of his work for Amnesty. This is his own account.",
     "Usman Hamid menulis pada Oktober 2026 bahwa ia mengalami gangguan dan intimidasi karena pekerjaannya di Amnesty. Ini adalah keterangannya sendiri."
    ],
    "s": [1]
   }
  ],
  "rec": [],
  "src": [
   ["UCA News, December 2017","https://www.ucanews.com/news/amnesty-international-opens-indonesia-office/81034"],
   ["Amnesty, October 2026","https://www.amnesty.org/en/latest/campaigns/2026/10/i-am-targeted-by-the-military-because-i-work-for-amnesty-but-i-refuse-to-let-fear-win/"],
   ["Springer interview with Usman Hamid","https://link.springer.com/chapter/10.1007/978-981-99-9655-1_34"],
   [
    "Amnesty Indonesia, 2025 general meeting",
    "https://www.amnesty.id/kabar-terbaru/siaran-pers/tetapkan-anggota-dewan-pengurus-baru-rapat-umum-tahunan-2025-amnesty-international-indonesia-serukan-perlawanan-atas-praktik-praktik-otoriter/06/2025/"
   ],
   ["Amnesty International report 2023/24","https://www.amnesty.id/wp-content/uploads/2024/05/040523_FINAL-AIR-23-24_MPFM.pdf"]
  ],
  "logo": 1
 },
 {
  "id": "perludem",
  "ab": "Perludem",
  "name": "Perludem",
  "legal": "Perkumpulan untuk Pemilu dan Demokrasi",
  "f": "gov",
  "col": "#8a1c5b",
  "web": "perludem.org",
  "since": null,
  "line": [
   "Set up by former election supervisors, and behind the ruling that splits national and local elections.",
   "Dibentuk mantan pengawas pemilu, dan pemohon putusan yang memisahkan pemilu nasional dan daerah."
  ],
  "foc": ["Election law, election research, and lawsuits at the Constitutional Court","Hukum pemilu, riset kepemiluan, dan uji materi di Mahkamah Konstitusi"],
  "facts": [
   [
    ["Founded","Berdiri"],
    ["By former members of the election supervisory committee. Date not checked","Oleh mantan anggota Panitia Pengawas Pemilu. Tanggal belum diperiksa"],
    0
   ],
   [["Executive director","Direktur eksekutif"],["Heroik Pratama","Heroik Pratama"],1],
   [["Chair of trustees","Ketua pembina"],["Didik Supriyanto","Didik Supriyanto"],2],
   [["Trustee","Anggota pembina"],["Titi Anggraini","Titi Anggraini"],3]
  ],
  "tot": null,
  "totn": ["Not checked yet.","Belum diperiksa."],
  "fin": null,
  "prog": [
   [["Judicial review","Uji Materi"],["Has challenged the election law several times.","Beberapa kali menguji UU Pemilu."]],
   [["Election research","Riset Pemilu"],["Comparative studies since 2012.","Studi perbandingan sejak 2012."]]
  ],
  "dt": ["Funding has not been checked yet.","Pendanaannya belum diperiksa."],
  "donors": [],
  "ds": null,
  "ck": [
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Executive director named","Direktur eksekutif tercantum"],1],
   [0.5,["Two trustees named","Dua pembina disebutkan"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": [
   {
    "y": 2025,
    "k": "court",
    "h": ["Wins the case that splits national and local elections","Menangkan perkara pemisahan pemilu nasional dan daerah"],
    "b": [
     "The Constitutional Court granted its petition, case 135 of 2024, on 26 June 2025. Lawmakers objected that the court had gone beyond its powers, while Perludem urged parliament to carry the ruling out.",
     "Mahkamah Konstitusi mengabulkan permohonannya dalam perkara No. 135 tahun 2024 pada 26 Juni 2025. DPR menilai MK melampaui kewenangan, sedangkan Perludem mendesak DPR menindaklanjuti putusan tersebut."
    ],
    "s": [4,5]
   }
  ],
  "rec": [],
  "src": [
   ["Hukumonline on its founding","https://www.hukumonline.com/berita/a/awasi-pilkada-mantan-anggota-panwas-bentuk-lsm-hol11635/"],
   ["Constitutional Court on follow-up to its rulings","https://www.mkri.id/berita/Pemantauan_dan_Evaluasi_Pelaksanaan_Putusan_Mahkamah_Konstitusi_Jilid_2-24164"],
   ["Liputan6 on Didik Supriyanto","https://www.liputan6.com/profile/didik-supriyanto"],
   ["Akurat on Perludem and the ruling","https://akurat.co/politik/799910/perludem-desak-dpr-dan-pemerintah-segera-tindaklanjuti-putusan-mk-soal-pemisahan-pemilu"],
   ["Emiten News, June 2025","https://emitennews.com/news/perludem-menang-mk-putuskan-pemilu-nasional-daerah-dipisah"],
   ["DPR library on the ruling","https://perpustakaan.dpr.go.id/epaper/index/popup/id/20144"]
  ],
  "logo": 0
 },
 {
  "id": "celios",
  "ab": "CELIOS",
  "name": "CELIOS",
  "legal": "Center of Economic and Law Studies",
  "f": "res",
  "col": "#00a25b",
  "web": "celios.co.id",
  "since": 2023,
  "line": ["An economics think tank known for questioning official figures.","Lembaga riset ekonomi yang dikenal mempertanyakan angka resmi."],
  "foc": ["Economic policy, public finance, and the digital economy","Kebijakan ekonomi, keuangan publik, dan ekonomi digital"],
  "facts": [
   [
    ["Foundation set up","Yayasan dibentuk"],
    ["7 February 2023, deed No. 15, as Yayasan CELIOS Pencerah Bangsa","7 Februari 2023, akta No. 15, sebagai Yayasan CELIOS Pencerah Bangsa"],
    2
   ],
   [["Executive director","Direktur eksekutif"],["Bhima Yudhistira Adhinegara","Bhima Yudhistira Adhinegara"],0],
   [["Fiscal policy director","Direktur kebijakan fiskal"],["Media Wahyudi Askar","Media Wahyudi Askar"],0],
   [["Digital economy director","Direktur ekonomi digital"],["Nailul Huda","Nailul Huda"],0]
  ],
  "tot": null,
  "fin": null,
  "prog": [
   [["Macroeconomic analysis","Analisis Makroekonomi"],["Tests growth and poverty data.","Menguji data pertumbuhan dan kemiskinan."]],
   [["Fiscal policy","Kebijakan Fiskal"],["Studies budget choices and their effects.","Mengkaji pilihan anggaran dan dampaknya."]]
  ],
  "dt": [
   "One 2026 report says it took no outside money. No general list of donors has been located.",
   "Salah satu laporan 2026 menyatakan tidak memakai dana luar. Daftar donatur secara umum belum ditemukan."
  ],
  "donors": [],
  "ds": 3,
  "ck": [
   [1,["Deed No. 15 cited","Akta No. 15 tercantum"],2],
   [1,["Foundation dated 7 February 2023","Yayasan tertanggal 7 Februari 2023"],2],
   [1,["Executive director named","Direktur eksekutif tercantum"],0],
   [0.5,["Three directors named","Tiga direktur disebutkan"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["States funding inside one report, no general policy located","Sumber dana dicantumkan dalam satu laporan, aturan umum belum ditemukan"],3],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": [
   {
    "y": 2025,
    "k": "dispute",
    "h": ["Asks the United Nations to review Indonesia's growth data","Meminta PBB meninjau data pertumbuhan ekonomi"],
    "b": [
     "CELIOS wrote to UN statistics bodies on 8 August, saying the official 5.12 percent growth figure did not match conditions on the ground. It said a UN reply arrived three days later.",
     "CELIOS menyurati badan statistik PBB pada 8 Agustus dan menilai angka resmi 5,12 persen tidak sesuai kondisi lapangan. CELIOS menyatakan balasan PBB diterima tiga hari kemudian."
    ],
    "s": [0,1]
   }
  ],
  "rec": [],
  "src": [
   ["CELIOS on its letter to the UN","https://celios.co.id/?p=4508"],
   ["Kontan on the UN reply","https://nasional.kontan.co.id/news/celios-sebut-pbb-sudah-balas-permintaan-audit-data-ekonomi-ri"],
   ["CELIOS, court filing of March 2026","https://celios.co.id/wp-content/uploads/2026/03/Gugatan-PMHP-ART-PTUN-2026-1.pdf"],
   ["CELIOS, two-year government report card, October 2026","https://celios.co.id/wp-content/uploads/2026/10/Rapor-2-Tahun-Pemerintahan-Prabowo%E2%80%93Gibran.pdf"]
  ],
  "logo": 1
 },
 {
  "id": "act",
  "ab": "ACT",
  "name": "Aksi Cepat Tanggap",
  "legal": "Yayasan Aksi Cepat Tanggap",
  "f": "aid",
  "col": "#00539c",
  "web": null,
  "since": null,
  "shut": 1,
  "line": [
   "Lost its fundraising license in 2022, and its former leaders were jailed for embezzlement.",
   "Kehilangan izin penggalangan dana pada 2022, dan mantan pimpinannya dipenjara karena penggelapan."
  ],
  "foc": ["Was: disaster relief and public fundraising","Dahulu: bantuan bencana dan penggalangan dana publik"],
  "facts": [
   [["Status","Status"],["Fundraising license revoked on 5 July 2022","Izin pengumpulan uang dan barang dicabut 5 Juli 2022"],0],
   [["President to 2019","Presiden hingga 2019"],["Ahyudin, also the founder","Ahyudin, sekaligus pendiri"],2],
   [["President, 2019 to 2022","Presiden, 2019 sampai 2022"],["Ibnu Khajar","Ibnu Khajar"],3],
   [
    ["Operating cut from donations","Potongan operasional dari donasi"],
    ["13.7 percent on average, above the 10 percent limit","Rata-rata 13,7 persen, di atas batas 10 persen"],
    1
   ]
  ],
  "tot": {
   "v": 138546388500,
   "y": ["one donor","satu donatur"],
   "w": ["Received from the Boeing fund alone. Public donations have not been totaled","Diterima dari dana Boeing saja. Donasi publik belum dijumlahkan"],
   "s": 2
  },
  "fin": null,
  "prog": [],
  "dt": ["The fund at the center of the court case.","Dana yang menjadi pokok perkara di pengadilan."],
  "donors": [["Boeing Community Investment Fund","c",138546388500,["for families of the Lion Air JT610 victims","untuk keluarga korban Lion Air JT610"]]],
  "ds": 2,
  "ck": [
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": [
   {
    "y": 2023,
    "k": "court",
    "h": ["Former leaders jailed over the Boeing fund","Mantan pimpinan dipenjara atas dana Boeing"],
    "b": [
     "The South Jakarta court sentenced Ahyudin to three and a half years and Ibnu Khajar to three years on 24 January, both for embezzlement. Former trustee chair Novariyadi Imam Akbari got three years in February. Prosecutors said Rp117 billion of the Rp138.5 billion was misused. We have not checked for appeals.",
     "PN Jakarta Selatan menghukum Ahyudin tiga setengah tahun dan Ibnu Khajar tiga tahun pada 24 Januari, keduanya karena penggelapan. Mantan ketua pembina Novariyadi Imam Akbari dihukum tiga tahun pada Februari. Jaksa menyebut Rp117 miliar dari Rp138,5 miliar diselewengkan. Upaya banding belum kami periksa."
    ],
    "s": [2,3,4]
   },
   {
    "y": 2022,
    "k": "gov",
    "h": ["Social affairs ministry revokes its license","Kementerian Sosial mencabut izinnya"],
    "b": [
     "The ministry acted after ACT's president said 13.7 percent of donations went to operations, above the 10 percent cap. ACT said it was shocked and had always cooperated.",
     "Kementerian bertindak setelah presiden ACT menyebut 13,7 persen donasi dipakai untuk operasional, di atas batas 10 persen. ACT menyatakan kaget dan mengaku selalu kooperatif."
    ],
    "s": [0,1,5]
   }
  ],
  "rec": [],
  "src": [
   ["Detik on the ministry decree","https://www.detik.com/jatim/berita/d-6164492/sah-kemensos-cabut-izin-aktivitas-pengumpulan-uang-dan-barang-act"],
   [
    "Databoks on the operating cut",
    "https://databoks.katadata.co.id/en/consumer-services/statistics/fea98eb72ceca29/ministry-of-social-affairs-revokes-acts-fundraising-license-details-of-its-past-programs-revealed"
   ],
   ["Antara on the Ahyudin verdict","https://sumut.antaranews.com/berita/516930/pendiri-act-ahyudin-divonis-tiga-tahun-enam-bulan-penjara"],
   ["Tirto on the Ibnu Khajar verdict","https://tirto.id/susul-ahyudin-eks-presiden-act-ibnu-khajar-divonis-3-tahun-bui-gBtQ"],
   ["Kontan on the Novariyadi verdict","https://nasional.kontan.co.id/news/terbukti-gelapkan-dana-boeing-eks-petinggi-act-novariyadi-divonis-3-tahun-penjara"],
   ["Merah Putih on ACT's response","https://www.merahputih.com/post/read/kaget-izinnya-dicabut-kemensos-act-klaim-selalu-kooperatif"]
  ],
  "logo": 0
 },
 {
  "id": "tuk",
  "ab": "TuK",
  "name": "TuK INDONESIA",
  "legal": "Perkumpulan Transformasi untuk Keadilan Indonesia",
  "f": "env",
  "col": "#e02127",
  "web": "tuk.or.id",
  "since": 2013,
  "line": [
   "Follows the bank loans behind palm oil, mining, and paper, and sued Bank Mandiri over one of them.",
   "Menelusuri kredit bank di balik sawit, tambang, dan kertas, serta menggugat Bank Mandiri atas salah satunya."
  ],
  "foc": ["Holding banks and investors to account for forest loss and land conflicts","Menuntut tanggung jawab bank dan investor atas deforestasi dan konflik lahan"],
  "facts": [
   [["Founded","Berdiri"],["10 May 2013, in Jakarta","10 Mei 2013, di Jakarta"],0],
   [["Legal form","Bentuk hukum"],["Association (perkumpulan). Deed not located","Perkumpulan. Akta belum ditemukan"],0],
   [["Executive director","Direktur eksekutif"],["Linda Rosalina, elected for 2023 to 2026","Linda Rosalina, terpilih untuk 2023 sampai 2026"],1],
   [["Before her","Pimpinan sebelumnya"],["Norman Jiwan (2013 to 2016), then Rahmawati Retno Winarni","Norman Jiwan (2013 sampai 2016), lalu Rahmawati Retno Winarni"],2],
   [["Highest body","Forum tertinggi"],["Members' meeting, which elects the director","Rapat anggota, yang memilih direktur"],1],
   [["Coalition","Koalisi"],["Forests and Finance","Forests and Finance"],0]
  ],
  "tot": {
   "x": ["NOK 4.05 million","NOK 4,05 juta"],
   "y": ["2016 to 2018","2016 sampai 2018"],
   "w": [
    "One Norwegian grant only, as reported by the donor. TuK's own yearly total has not been located",
    "Hanya satu hibah Norwegia, menurut laporan donornya. Total tahunan dari TuK sendiri belum ditemukan"
   ],
   "s": 3
  },
  "fin": null,
  "prog": [
   [
    ["Financial sector advocacy","Advokasi Sektor Keuangan"],
    ["Presses banks and regulators to apply environmental and social rules.","Mendesak bank dan regulator menerapkan aturan lingkungan dan sosial."]
   ],
   [["Palm oil tycoons","Taipan Sawit"],["Studies who controls the plantations of 25 business groups.","Meneliti siapa yang menguasai kebun milik 25 grup usaha."]],
   [
    ["Exclusion List","Exclusion List"],
    ["A list with IPB University that helps lenders screen palm oil companies.","Daftar bersama IPB University untuk membantu bank menyaring perusahaan sawit."]
   ],
   [
    ["Community support","Penguatan Komunitas"],
    ["Works with communities near nickel parks in Morowali and in South Papua.","Mendampingi warga di sekitar kawasan nikel Morowali dan di Papua Selatan."]
   ]
  ],
  "dt": [
   "TuK's website and its 19-page profile name no donors. The one below comes from the donor's own page.",
   "Situs dan profil 19 halaman TuK tidak menyebutkan donatur. Nama di bawah berasal dari laman donornya."
  ],
  "donors": [["Norad","g",null,["NOK 4,046,000 paid, for work on bank lending","NOK 4.046.000 dicairkan, untuk isu pembiayaan bank"]]],
  "ds": 3,
  "ck": [
   [0.5,["Association, deed not located","Perkumpulan, akta belum ditemukan"],0],
   [1,["10 May 2013","10 Mei 2013"],0],
   [1,["Director named, with her term","Direktur dan masa jabatannya tercantum"],1],
   [0.5,["Only the chair of the board is named","Hanya ketua badan pengurus yang disebutkan"],1],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["One grant located, on the donor's page and not on TuK's","Satu hibah ditemukan, di laman donor dan bukan di situs TuK"],3],
   [0.5,["One grant only","Hanya satu hibah"],3],
   [0.5,["Organization profile located, no annual report","Profil organisasi ditemukan, laporan tahunan belum"],4],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["One grant only","Hanya satu hibah"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": [
   {
    "y": 2025,
    "k": "court",
    "h": ["Court declares its lawsuit against Bank Mandiri inadmissible","Gugatannya terhadap Bank Mandiri dinyatakan tidak dapat diterima"],
    "b": [
     "TuK sued the bank in November 2024 over loans linked to PT Agro Nusa Abadi, a palm oil unit of Astra Agro Lestari that TuK says has no land use title. In July 2025 the South Jakarta court declared it inadmissible on formal grounds, because not every necessary party had been sued. It did not rule on the substance. We have not located the bank's public reply or a further ruling.",
     "TuK menggugat pada November 2024 atas kredit yang terkait PT Agro Nusa Abadi, anak usaha Astra Agro Lestari yang menurut TuK tidak memiliki HGU. Pada Juli 2025 PN Jakarta Selatan menyatakan gugatan tidak dapat diterima karena kurang pihak. Pokok perkaranya tidak diputus. Tanggapan publik Bank Mandiri dan putusan lanjutan belum kami temukan."
    ],
    "s": [5,6,7]
   },
   {
    "y": 2023,
    "k": "dispute",
    "h": ["Calls palm oil certification a failure","Menyebut sertifikasi sawit gagal"],
    "b": [
     "TuK said the RSPO label had failed in its mission after 20 years and risked greenwashing. RSPO replied that it makes sure each certificate is issued properly, and that criticism should be judged case by case.",
     "TuK menilai label RSPO gagal menjalankan misinya setelah 20 tahun dan berpotensi menjadi greenwashing. RSPO menjawab bahwa setiap sertifikat diberikan dengan benar, dan kritik harus dilihat kasus per kasus."
    ],
    "s": [8,9]
   }
  ],
  "rec": [
   [
    [
     "Norway's aid agency says the grant work ended on 6 April 2018 at the partner's request. The reason is not given.",
     "Badan bantuan Norwegia menyatakan kegiatan hibah dihentikan pada 6 April 2018 atas permintaan mitra. Alasannya tidak disebutkan."
    ],
    3
   ]
  ],
  "src": [
   ["TuK INDONESIA, about page","https://www.tuk.or.id/siapa-kami/"],
   ["TuK INDONESIA, members' meeting, June 2023","https://www.tuk.or.id/2023/06/rapat-anggota-luar-biasa-tuk-indonesia-tahun-2023/"],
   ["Forests and Finance newsletter, March 2017","https://www.tuk.or.id/wp-content/uploads/2018/02/Newsletter-edisi-kedua-Maret-2017.pdf"],
   [
    "Norad, grant page",
    "https://norad.no/en/front/funding/climate-and-forest-initiative-support-scheme/grants-2013-2015/projects/sustainable-financing-for-palm-oil-pulp-and-paper-sectors"
   ],
   ["TuK INDONESIA, organization profile","https://www.tuk.or.id/wp-content/uploads/Profile-Organization-TuK-INDONESIA.pdf"],
   [
    "InfoSAWIT on the ruling",
    "https://www.en.infosawit.com/news/16163/tuk-indonesia-s-lawsuit-rejected--substance-not-discussed--bank-mandiri-s-responsibility-remains-questionable"
   ],
   ["Forests and Finance on the ruling","https://forestsandfinance.org/id/news-id/court-issues-dismissal-on-bank-mandiri-lawsuit/"],
   ["BankTrack on the filing","https://www.banktrack.org/article/tuk_indonesia_files_lawsuit_against_bank_mandiri_over_esg_violations_1"],
   ["Katadata, with RSPO's reply","https://katadata.co.id/amp/ekonomi-hijau/ekonomi-sirkular/655c88a4e11fb/proses-sertifikasi-rspo-berpotensi-jadi-greenwashing"],
   ["Indonesia Business Post, with RSPO's reply","https://indonesiabusinesspost.com/?p=36216"],
   ["TuK INDONESIA, home page","https://www.tuk.or.id/"],
   [
    "BankTrack on the friend-of-court briefs",
    "https://www.banktrack.org/article/eight_civil_organizations_file_amicus_curiae_urge_court_to_hold_bank_mandiri_accountable_for_destructive_financing"
   ]
  ],
  "logo": 1
 },
 {
  "id": "aman",
  "ab": "AMAN",
  "name": "AMAN",
  "legal": "Aliansi Masyarakat Adat Nusantara",
  "f": "law",
  "col": "#f5821f",
  "web": "aman.or.id",
  "since": 1999,
  "line": [
   "The national alliance of Indigenous peoples, which posts its books every month.",
   "Aliansi masyarakat adat tingkat nasional yang menerbitkan laporan keuangan setiap bulan."
  ],
  "foc": ["Recognition of Indigenous peoples and their customary land","Pengakuan masyarakat adat dan wilayah adatnya"],
  "facts": [
   [["Founded","Berdiri"],["17 March 1999, in Jakarta","17 Maret 1999, di Jakarta"],0],
   [["Legal form","Bentuk hukum"],["Deed No. 26 of 24 April 2001, last changed in August 2023","Akta No. 26 tanggal 24 April 2001, terakhir diubah Agustus 2023"],0],
   [["Secretary general","Sekretaris jenderal"],["Rukka Sombolinggi, per the 2023 accounts","Rukka Sombolinggi, per laporan 2023"],0],
   [["National Council chair","Ketua Dewan Nasional"],["Stefanus Masiun, in 2023","Stefanus Masiun, pada 2023"],0],
   [["Total assets","Total aset"],["Rp164.2 billion at the end of 2023","Rp164,2 miliar pada akhir 2023"],0],
   [["Work plan","Program kerja"],["2022 to 2027","2022 sampai 2027"],1]
  ],
  "tot": {
   "v": 77009548028,
   "y": ["2023","2023"],
   "w": ["Tied and untied donations. The year before was Rp165.9 billion","Donasi terikat dan tidak terikat. Tahun sebelumnya Rp165,9 miliar"],
   "s": 0
  },
  "fin": {
   "u": ["Rp billion","Rp miliar"],
   "rows": [["2022",165.87,61.62],["2023",77.01,75.57]],
   "s": 0,
   "note": ["The income bar counts donations only.","Batang penerimaan hanya menghitung donasi."]
  },
  "prog": [
   [["Customary land","Wilayah Adat"],["Maps territories and presses for legal recognition.","Memetakan wilayah adat dan mendorong pengakuan hukum."]],
   [["Community economy","Ekonomi Komunitas"],["Supports community-owned businesses and cooperatives.","Mendukung badan usaha dan koperasi milik masyarakat adat."]],
   [["Emergency response","Tanggap Darurat"],["Publishes separate monthly accounts for this fund.","Laporan keuangan dananya terbit terpisah setiap bulan."]]
  ],
  "dt": [
   "The largest tied donations in the audited 2023 accounts. Many smaller donors are listed there too.",
   "Donasi terikat terbesar dalam laporan audit 2023. Banyak donatur lain yang lebih kecil juga tercantum di sana."
  ],
  "donors": [
   ["Tenure Facility","n",21787130475],
   ["Skoll Award","f",13737347375],
   ["NICFI","g",8439574071,["Norway's forest and climate fund","dana hutan dan iklim Norwegia"]],
   ["Wikimedia Foundation","f",2959778000],
   ["Thousand Currents","f",2691850750],
   ["Christensen Fund","f",1847990950,["through IPAS","melalui IPAS"]],
   ["NDI","n",1636226875],
   ["Open Society Foundations","f",1477500000],
   ["Silicon Valley","x",1191084180,["as written in the accounts","sesuai penulisan dalam laporan"]],
   ["Skoll Foundation","f",1140000000],
   ["Climate and Land Use Alliance","f",1007000424,["through IPAS","melalui IPAS"]],
   ["GATC","n",771230250,["global alliance of Indigenous communities","aliansi komunitas adat dunia"]]
  ],
  "ds": 0,
  "ck": [
   [1,["Deed number and ministry approval cited","Nomor akta dan pengesahan kementerian tercantum"],0],
   [1,["17 March 1999","17 Maret 1999"],0],
   [0.5,["Latest name we read is in the 2023 accounts","Nama terbaru yang kami baca ada dalam laporan 2023"],0],
   [1,["Deputies and directors listed in the 2023 accounts","Deputi dan direktur tercantum dalam laporan 2023"],0],
   [0.5,["An elected National Council sits beside the executive","Dewan Nasional mendampingi pengurus besar"],0],
   [1,["Audits and monthly reports posted","Laporan audit dan laporan bulanan terbit"],2],
   [
    0.5,
    ["Monthly reports posted to October 2026, latest audit we read covers 2023","Laporan bulanan terbit hingga Oktober 2026, audit terbaru yang kami baca untuk 2023"],
    1
   ],
   [1,["Independent auditor's report for 2023","Laporan auditor independen untuk 2023"],0],
   [1,["Donors listed in the notes","Donatur tercantum dalam catatan laporan"],0],
   [1,["Rupiah amount for each donor","Nilai rupiah untuk setiap donatur"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Rp77.0 billion in donations in 2023","Donasi Rp77,0 miliar pada 2023"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "Donations fell by more than half, from Rp165.9 billion in 2022 to Rp77.0 billion in 2023.",
     "Donasi turun lebih dari separuh, dari Rp165,9 miliar pada 2022 menjadi Rp77,0 miliar pada 2023."
    ],
    0
   ]
  ],
  "src": [
   ["Audited accounts 2023","https://aman.or.id/files/organization-document/34663REPORT%20FINAL%20AUDIT%20ALIANSI%20MASYARAKAT%20ADAT%20NUSANTARA%202023.pdf"],
   ["AMAN, home page","https://www.aman.or.id/"],
   ["AMAN, audit and finance reports","https://www.aman.or.id/audit-lembaga-aliansi-masyarakat-adat-nusantara"]
  ],
  "logo": 1
 },
 {
  "id": "kemitraan",
  "ab": "Kemitraan",
  "name": "Kemitraan",
  "legal": "Kemitraan bagi Pembaruan Tata Pemerintahan (Partnership for Governance Reform)",
  "f": "gov",
  "col": "#ef3340",
  "web": "kemitraan.or.id",
  "since": 2000,
  "line": [
   "Began as a donor trust fund run by the United Nations, and lists every donor since 2000.",
   "Berawal dari dana perwalian donor yang dikelola PBB, dan merinci semua donatur sejak 2000."
  ],
  "foc": ["Clean government, climate adaptation, and social inclusion","Pemerintahan bersih, adaptasi iklim, dan inklusi sosial"],
  "facts": [
   [["Founded","Berdiri"],["2000, from a fund managed by UNDP","2000, dari dana yang dikelola UNDP"],1],
   [["Executive director","Direktur eksekutif"],["Laode M. Syarif, per the 2023 report","Laode M. Syarif, per laporan 2023"],0],
   [["Executive board","Dewan eksekutif"],["Includes Noke Kiroyan and Eva Kusuma Sundari","Termasuk Noke Kiroyan dan Eva Kusuma Sundari"],0],
   [["Staff and contractors","Staf dan kontraktor"],["102 at the end of 2023","102 orang pada akhir 2023"],0],
   [["Received since 2000","Diterima sejak 2000"],["US$186.5 million to 2023, own funds included","US$186,5 juta hingga 2023, termasuk dana sendiri"],0],
   [["Program spending, 2024","Belanja program, 2024"],["US$16.4 million, its highest yet","US$16,4 juta, tertinggi sejauh ini"],2]
  ],
  "tot": {"x":["US$7.96 million","US$7,96 juta"],"y":["2023","2023"],"w":["Donor contributions, without its own funds","Kontribusi donatur, tanpa dana sendiri"],"s":0},
  "fin": null,
  "prog": [
   [["Anti-corruption","Antikorupsi"],["Conflict of interest reviews in 17 institutions.","Kajian konflik kepentingan di 17 lembaga."]],
   [["Climate adaptation","Adaptasi Iklim"],["Coastal and city projects paid for by the Adaptation Fund.","Proyek pesisir dan kota yang dibiayai Adaptation Fund."]],
   [
    ["Estungkara","Estungkara"],
    ["Basic services for about 3,700 women, Indigenous people, and minorities.","Layanan dasar bagi sekitar 3.700 perempuan, masyarakat adat, dan minoritas."]
   ],
   [["Defender protection","Perlindungan Pembela HAM"],["Emergency help for 44 human rights defenders in 2023.","Bantuan darurat bagi 44 pembela HAM pada 2023."]]
  ],
  "dt": [
   "Money received from each donor in 2023, from the annex of its annual report. We read the currency as US dollars, as in its 2021 report.",
   "Dana dari setiap donatur pada 2023, dari lampiran laporan tahunannya. Mata uangnya kami baca sebagai dolar AS, seperti dalam laporan 2021."
  ],
  "donors": [
   ["Adaptation Fund","n",null,["US$3.05 million","US$3,05 juta"]],
   ["US Government","g",null,["US$2.67 million","US$2,67 juta"]],
   ["Cowater","c",null,["US$806,000","US$806 ribu"]],
   ["P3PD","p",null,["US$488,000","US$488 ribu"]],
   ["Ford Foundation","f",null,["US$205,000","US$205 ribu"]],
   ["UNEP","n",null,["US$178,000","US$178 ribu"]],
   ["IDH","n",null,["US$176,000","US$176 ribu"]],
   ["Government of Canada","g",null,["US$157,000","US$157 ribu"]],
   ["UNODC","n",null,["US$137,000","US$137 ribu"]],
   ["The Asia Foundation","f",null,["US$72,000","US$72 ribu"]]
  ],
  "ds": 0,
  "ck": [
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["2000","2000"],1],
   [0.5,["Latest name we read is in the 2023 report","Nama terbaru yang kami baca ada dalam laporan 2023"],0],
   [0.5,["Two board members named","Dua anggota dewan disebutkan"],0],
   [0.5,["A Board of Trustees exists, names not extracted","Ada Board of Trustees, nama belum disalin"],3],
   [1,["Audited statements printed in the 2021 annual report","Laporan audit dimuat dalam laporan tahunan 2021"],4],
   [0.5,["2024 annual report posted, its accounts not yet opened","Laporan tahunan 2024 terbit, laporan keuangannya belum dibuka"],2],
   [1,["Clean opinions reported for 2022, 2023, and 2024","Opini wajar dilaporkan untuk 2022, 2023, dan 2024"],2],
   [1,["Every donor since 2000 listed","Semua donatur sejak 2000 tercantum"],0],
   [1,["Amount for each donor","Nilai untuk setiap donatur"],0],
   [1,["Posted for 2021 to 2024","Terbit untuk 2021 sampai 2024"],1],
   [1,["Hectares, people, and institutions counted","Hektare, orang, dan lembaga dihitung"],0],
   [1,["US$7.96 million from donors in 2023","US$7,96 juta dari donatur pada 2023"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "Two donors, the Adaptation Fund and the US government, gave 72 percent of its 2023 donor money, by our calculation.",
     "Menurut hitungan kami, dua donatur, yaitu Adaptation Fund dan pemerintah AS, menyumbang 72 persen dana donatur 2023."
    ],
    0
   ]
  ],
  "src": [
   ["Annual report 2023","https://kemitraan.or.id/wp-content/uploads/2024/10/Annual-Report-KEMITRAAN-2023-Final-221024.pdf"],
   ["Kemitraan, annual reports and history","https://www.kemitraan.or.id/en/publications/annual-report/"],
   ["Annual report 2024, summary page","https://kemitraan.or.id/en/annual-report/kemitraan-annual-report-2024-bridging-the-gap-through-collaborative-governance/"],
   ["Internal auditor terms of reference, 2026","https://kemitraan.or.id/wp-content/uploads/2026/09/TOR-Internal-Auditor.pdf"],
   ["Annual report 2021","https://kemitraan.or.id/wp-content/uploads/2023/08/KEMITRAAN-Annual-Report-2021-.pdf"]
  ],
  "logo": 1
 },
 {
  "id": "penabulu",
  "ab": "Penabulu",
  "name": "Penabulu",
  "legal": "Yayasan Penabulu",
  "f": "gov",
  "col": "#2f8fc4",
  "web": "penabulufoundation.org",
  "since": 2003,
  "line": [
   "Channels grants to smaller groups, and is on its way to becoming Oxfam in Indonesia.",
   "Menyalurkan hibah ke lembaga yang lebih kecil, dan sedang menuju menjadi Oxfam di Indonesia."
  ],
  "foc": ["Managing grants and building the capacity of local civil society groups","Mengelola hibah dan memperkuat kapasitas organisasi masyarakat sipil daerah"],
  "facts": [
   [["Founded","Berdiri"],["2003","2003"],0],
   [["Legal form","Bentuk hukum"],["Foundation (yayasan). Deed not located","Yayasan. Akta belum ditemukan"],0],
   [["Oxfam status","Status Oxfam"],["Prospective affiliate since November 2023","Calon afiliasi sejak November 2023"],0],
   [
    ["Largest program located","Program terbesar yang ditemukan"],
    ["Community tuberculosis program in 30 provinces, with STPI","Program tuberkulosis komunitas di 30 provinsi, bersama STPI"],
    0
   ],
   [["Complaints channel","Kanal pengaduan"],["KOLEGA, open to the public","KOLEGA, terbuka untuk umum"],0]
  ],
  "tot": {
   "x": ["About Rp220 billion","Sekitar Rp220 miliar"],
   "y": ["2023","2023"],
   "w": [
    "Total income as rounded in its own fundraising study. The audited 2023 figure has not been transcribed yet",
    "Total pendapatan menurut pembulatan dalam studi penggalangan dananya. Angka audit 2023 belum kami salin"
   ],
   "s": 3
  },
  "fin": null,
  "prog": [
   [["Grant management","Pengelolaan Hibah"],["Raises, channels, and manages funds for partners.","Menghimpun, menyalurkan, dan mengelola dana bagi mitra."]],
   [["Ending tuberculosis","Eliminasi TBC"],["Funded by the Global Fund for 2021 to 2026.","Didanai Global Fund untuk 2021 sampai 2026."]],
   [["Disaster response","Respons Bencana"],["Posts a list of donations received, name by name.","Memuat daftar donasi yang diterima, nama demi nama."]],
   [["Carbon-Connect","Carbon-Connect"],["Links local climate projects with carbon markets.","Menghubungkan proyek iklim lokal dengan pasar karbon."]]
  ],
  "dt": ["Funders named on its website. Amounts per donor have not been checked.","Pendana yang disebut di situsnya. Nilai per donatur belum diperiksa."],
  "donors": [
   ["Global Fund","n",null,["tuberculosis, 2021 to 2026","tuberkulosis, 2021 sampai 2026"]],
   ["Luminate","f",null,["digital inequality program","program ketimpangan digital"]]
  ],
  "ds": 0,
  "ck": [
   [0.5,["Foundation, deed not located","Yayasan, akta belum ditemukan"],0],
   [1,["2003","2003"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Audit reports posted for 2017 to 2024","Laporan audit terbit untuk 2017 sampai 2024"],1],
   [1,["2024 audit posted","Audit 2024 terbit"],1],
   [1,["Audited every year","Diaudit setiap tahun"],1],
   [0.5,["Two funders named, full list not extracted","Dua pendana disebutkan, daftar lengkap belum disalin"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Posted up to 2022","Terbit hingga 2022"],2],
   [0.5,["Coverage of one program counted","Jangkauan satu program dihitung"],0],
   [0.5,["Rounded figure only","Hanya angka pembulatan"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Complaints and safeguarding channel","Kanal pengaduan dan perlindungan"],0]
  ],
  "cases": null,
  "rec": [],
  "src": [
   ["Penabulu, home page","https://penabulufoundation.org/en/"],
   ["Penabulu, audit reports","https://penabulufoundation.org/en/financial-report/"],
   ["Penabulu, annual reports","https://penabulufoundation.org/en/annual-report/"],
   [
    "Penabulu, digital fundraising study, 2024",
    "https://researchinstitute.penabulufoundation.org/wp-content/uploads/2024/07/Laporan-Studi-Digital-Fundraising-Strategy-Development-2024.pdf"
   ]
  ],
  "logo": 1
 },
 {
  "id": "plan",
  "ab": "Plan",
  "name": "Plan Indonesia",
  "legal": "Yayasan Plan International Indonesia",
  "f": "aid",
  "col": "#0072ce",
  "web": "planindonesia.org",
  "since": 1969,
  "line": [
   "A child sponsorship charity, in Indonesia since 1969 and a national foundation since 2017.",
   "Lembaga sponsor anak yang hadir sejak 1969 dan menjadi yayasan nasional pada 2017."
  ],
  "foc": ["Children's rights and equality for girls","Hak anak dan kesetaraan bagi anak perempuan"],
  "facts": [
   [["In Indonesia since","Hadir di Indonesia sejak"],["1969","1969"],1],
   [["Legal form","Bentuk hukum"],["Foundation since 2017. Deed not located","Yayasan sejak 2017. Akta belum ditemukan"],1],
   [["Executive director","Direktur eksekutif"],["Dini Widiastuti, as of 2022","Dini Widiastuti, per 2022"],2],
   [["Sponsored children","Anak sponsor"],["More than 30,000","Lebih dari 30.000"],0],
   [["Direct participants","Peserta langsung"],["127,385 in 1,051 communities","127.385 orang di 1.051 komunitas"],0]
  ],
  "tot": null,
  "totn": ["Annual reports to 2026 are posted, but we have not read their accounts yet.","Laporan tahunan hingga 2026 tersedia, tetapi isi keuangannya belum kami baca."],
  "fin": null,
  "prog": [
   [["Child sponsorship","Sponsor Anak"],["Regular gifts tied to a child and the village.","Donasi rutin untuk seorang anak dan desanya."]],
   [["Youth jobs","Kerja bagi Kaum Muda"],["Digital and vocational training, backed by companies.","Pelatihan digital dan vokasi, didukung perusahaan."]],
   [["Emergency response","Tanggap Darurat"],["Aid after earthquakes in Cianjur and East Nusa Tenggara.","Bantuan setelah gempa di Cianjur dan Nusa Tenggara Timur."]]
  ],
  "dt": [
   "Companies named as program backers in its press releases, plus gifts from the public.",
   "Perusahaan yang disebut sebagai pendukung program dalam siaran persnya, ditambah donasi masyarakat."
  ],
  "donors": [
   ["Citi Foundation","c",null,["youth jobs in Bali, 2022","kerja kaum muda di Bali, 2022"]],
   ["AstraZeneca","c",null,["Young Health Programme","Young Health Programme"]],
   ["Accenture","c",null,["digital skills, from 2018","keterampilan digital, sejak 2018"]],
   ["Individual donors","u"]
  ],
  "ds": 2,
  "ck": [
   [0.5,["Foundation since 2017, deed not located","Yayasan sejak 2017, akta belum ditemukan"],1],
   [1,["In Indonesia since 1969","Di Indonesia sejak 1969"],1],
   [0.5,["Latest name located is from 2022","Nama terbaru yang ditemukan dari 2022"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0.5,["Says annual reports cover its finances, files not opened","Menyatakan laporan tahunan memuat kinerja keuangan, berkas belum dibuka"],3],
   [0.5,["2026 annual report posted, its accounts not yet opened","Laporan tahunan 2026 terbit, isi keuangannya belum dibuka"],0],
   [0.5,["Says it is audited every year, file not located","Menyatakan diaudit setiap tahun, berkas belum ditemukan"],4],
   [1,["Three company donors named","Tiga donatur perusahaan disebutkan"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Posted for 2019 to 2026","Terbit untuk 2019 sampai 2026"],0],
   [1,["Communities and participants counted","Komunitas dan peserta dihitung"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [],
  "src": [
   ["Plan Indonesia, annual reports","https://planindonesia.org/laporan-tahunan/"],
   ["Plan Indonesia, publications","https://plan-international.or.id/id/publikasi/page/4/"],
   [
    "Plan Indonesia and Citi, December 2022",
    "https://plan-international.or.id/en/citi-indonesia-dan-plan-indonesia-perkuat-kapasitas-ekonomi-generasi-muda-marginal-di-bali/"
   ],
   ["Plan Indonesia on how it raises money","https://planindonesia.org/cara-kami-menggalang-dana/"],
   ["Plan Indonesia, telefundraising questions","https://plan-international.or.id/en/f-a-q-telefundraising/"]
  ],
  "logo": 1
 },
 {
  "id": "lazisnu",
  "ab": "LAZISNU",
  "name": "NU Care-LAZISNU",
  "legal": "Lembaga Amil Zakat, Infak, dan Sedekah Nahdlatul Ulama",
  "f": "aid",
  "col": "#1a7a3c",
  "web": "nucare.id",
  "since": 2004,
  "line": ["The zakat body of Nahdlatul Ulama, known for coin boxes in members' homes.","Lembaga zakat Nahdlatul Ulama, dikenal lewat kotak koin di rumah warga."],
  "foc": ["Zakat, infaq, and alms for education, health, and livelihoods","Zakat, infak, dan sedekah untuk pendidikan, kesehatan, dan ekonomi"],
  "facts": [
   [["Founded","Berdiri"],["2004, by order of the 31st NU congress","2004, sesuai amanat Muktamar NU ke-31"],0],
   [["License","Izin"],["National zakat body, ministry decree No. 255 of 2016","LAZ nasional, SK Menteri Agama No. 255 Tahun 2016"],0],
   [["Chair","Ketua"],["Hasan Ali Bahar, as of the 2024 results","Hasan Ali Bahar, per laporan 2024"],1],
   [["People helped, 2024","Penerima manfaat, 2024"],["1,693,170 through the central office","1.693.170 melalui kantor pusat"],1],
   [["Auditor","Auditor"],["KAP Mansur Arifin Suharyono, for 2023","KAP Mansur Arifin Suharyono, untuk 2023"],2]
  ],
  "tot": {"v":105823262242,"y":["2024","2024"],"w":["Raised by the central office, before the audit","Dihimpun kantor pusat, sebelum diaudit"],"s":1},
  "fin": null,
  "prog": [
   [["Education","Pendidikan"],["Scholarships for students and Islamic boarding schools.","Beasiswa bagi mahasiswa dan santri."]],
   [["Health","Kesehatan"],["One of five main program areas.","Salah satu dari lima program utama."]],
   [["Economy","Ekonomi"],["Capital for small traders.","Modal bagi pedagang kecil."]],
   [["Disaster aid","Bantuan Bencana"],["Appeals for Cianjur, Palestine, and forest fire smoke.","Penggalangan dana untuk Cianjur, Palestina, dan asap karhutla."]]
  ],
  "dt": ["Money from the public. Donors are not listed by name.","Dana masyarakat. Nama donatur tidak dirinci."],
  "donors": [["Public zakat, infaq, and alms","u",105823262242,["2024, central office","2024, kantor pusat"]]],
  "ds": 1,
  "ck": [
   [1,["Ministry decree cited","Keputusan menteri tercantum"],0],
   [1,["2004","2004"],0],
   [1,["Chair named with the 2024 results","Ketua disebut dalam laporan 2024"],1],
   [0.5,["Chair and secretary named","Ketua dan sekretaris disebutkan"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0.5,["Audit result announced, file not opened","Hasil audit diumumkan, berkas belum dibuka"],2],
   [0,["Latest national audit located covers 2023","Audit pusat terbaru yang ditemukan untuk 2023"],2],
   [1,["Clean opinion for 2023","Opini wajar untuk 2023"],2],
   [0.5,["Public donors as a group","Donatur masyarakat secara umum"],1],
   [0.5,["Total only","Hanya total"],1],
   [1,["Posted for 2021 to 2023","Terbit untuk 2021 sampai 2023"],3],
   [1,["People helped counted","Penerima manfaat dihitung"],1],
   [1,["Rp105.8 billion raised in 2024","Terhimpun Rp105,8 miliar pada 2024"],1],
   [1,["Says it takes no money from crime or laundering","Menyatakan tidak menerima dana kejahatan atau pencucian uang"],4],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "Its website gives more than Rp2.3 trillion raised in 2023, and about Rp2.8 trillion for all of 2016 to 2025. One year would then make up most of a decade, and the page does not explain why.",
     "Situsnya menyebut lebih dari Rp2,3 triliun terhimpun pada 2023, dan sekitar Rp2,8 triliun untuk seluruh 2016 sampai 2025. Artinya satu tahun mencakup sebagian besar dana sepuluh tahun, dan laman itu tidak menjelaskannya."
    ],
    3
   ]
  ],
  "src": [
   ["NU Care-LAZISNU, profile","https://www.nucare.id/profil/sekilas"],
   ["NU Online Jatim on the 2024 total","https://jatim.nu.or.id/nuonline/naik-157-lazisnu-pbnu-raih-penghimpunan-dana-rp105-8-miliar-di-tahun-2024-MOj0D"],
   ["NU Online on the 2023 audit","https://www.nu.or.id/nasional/laporan-keuangan-nu-care-lazisnu-2023-raih-predikat-wtp-bukti-transparansi-pengelolaan-zis-uPLPD"],
   ["NU Care-LAZISNU, annual reports","https://www.nucare.id/layanan/annual-report"],
   ["NU Care-LAZISNU, home page","https://www.nucare.id/"]
  ],
  "logo": 1
 },
 {
  "id": "auriga",
  "ab": "Auriga",
  "name": "Auriga Nusantara",
  "legal": "Yayasan Auriga Nusantara",
  "f": "env",
  "col": "#c62127",
  "web": "auriga.or.id",
  "since": 2009,
  "line": ["Tracks deforestation by satellite, and was called Silvagama until 2014.","Melacak deforestasi lewat satelit, dan bernama Silvagama hingga 2014."],
  "foc": ["Deforestation, mining, and law enforcement on natural resources","Deforestasi, tambang, dan penegakan hukum sumber daya alam"],
  "facts": [
   [["Founded","Berdiri"],["12 November 2009, as Yayasan Silvagama","12 November 2009, sebagai Yayasan Silvagama"],0],
   [["Renamed","Berganti nama"],["26 May 2014, deed No. 02, approved in July 2014","26 Mei 2014, akta No. 02, disahkan Juli 2014"],0],
   [["Chair","Ketua"],["Timer Manurung","Timer Manurung"],1],
   [["Deputies","Deputi"],["Hendrik Siregar and Triana Ramdani","Hendrik Siregar dan Triana Ramdani"],1]
  ],
  "tot": null,
  "fin": null,
  "prog": [
   [["MapBiomas Indonesia","MapBiomas Indonesia"],["Open maps of land cover in ten classes.","Peta terbuka tutupan lahan dalam sepuluh kelas."]],
   [
    ["Way Kambas reforestation","Reforestasi Way Kambas"],
    ["1,300 hectares of grassland in Lampung, with the national park.","1.300 hektare ilalang di Lampung, bersama balai taman nasional."]
   ],
   [["Environmental defenders","Pembela Lingkungan"],["Records threats against activists.","Mendokumentasikan ancaman terhadap aktivis."]]
  ],
  "dt": ["No donor list has been located on its website.","Daftar donatur belum ditemukan di situsnya."],
  "donors": [],
  "ds": null,
  "ck": [
   [1,["Deed and ministry decree cited","Akta dan keputusan menteri tercantum"],0],
   [1,["12 November 2009","12 November 2009"],0],
   [1,["Chair named","Ketua tercantum"],1],
   [1,["Chair, deputies, and directors listed","Ketua, deputi, dan direktur tercantum"],1],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["One reforestation project counted","Satu proyek reforestasi dihitung"],0],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [
   [
    [
     "Its history page dates ministry approval of the old foundation to 27 April 2020, six years after the name changed. That looks like a typing error.",
     "Laman sejarahnya mencantumkan pengesahan yayasan lama pada 27 April 2020, enam tahun setelah berganti nama. Tampaknya salah ketik."
    ],
    0
   ]
  ],
  "src": [["Auriga Nusantara, history","https://auriga.or.id/history?lang=id"],["Auriga Nusantara, team","https://auriga.or.id/team?lang=id"]],
  "logo": 1
 },
 {
  "id": "elsam",
  "ab": "ELSAM",
  "name": "ELSAM",
  "legal": "Perkumpulan Lembaga Studi dan Advokasi Masyarakat",
  "f": "law",
  "col": "#1f7a33",
  "web": "elsam.or.id",
  "since": 1993,
  "line": [
   "A human rights think tank with a full list of officers and members, but no accounts located.",
   "Lembaga kajian HAM dengan daftar pengurus dan anggota lengkap, tetapi laporan keuangannya belum ditemukan."
  ],
  "foc": ["Human rights research, data protection, and transitional justice","Riset HAM, pelindungan data pribadi, dan keadilan transisional"],
  "facts": [
   [["Founded","Berdiri"],["14 August 1993","14 Agustus 1993"],0],
   [["Legal form","Bentuk hukum"],["Association, ministry decree AHU-17.AH.01.07 of 2014","Perkumpulan, keputusan menteri AHU-17.AH.01.07 Tahun 2014"],1],
   [["Executive director","Direktur eksekutif"],["Desiana Samosir","Desiana Samosir"],2],
   [["Chair of the board","Ketua pengurus"],["Sandra Moniaga, 2023 to 2027","Sandra Moniaga, 2023 sampai 2027"],2],
   [["Chair of supervisors","Ketua pengawas"],["Inaya Rakhmani, 2023 to 2027","Inaya Rakhmani, 2023 sampai 2027"],2],
   [["Members","Anggota"],["25 named on its website","25 orang tercantum di situsnya"],2]
  ],
  "tot": null,
  "fin": null,
  "prog": [
   [["Technology and rights","Teknologi dan HAM"],["Worked on the personal data protection law.","Terlibat dalam penyusunan UU Pelindungan Data Pribadi."]],
   [["Business and rights","Bisnis dan HAM"],["Studies how companies affect communities.","Mengkaji dampak perusahaan terhadap warga."]],
   [["Transitional justice","Keadilan Transisional"],["Accountability for past abuses.","Akuntabilitas atas pelanggaran masa lalu."]],
   [["Human rights courses","Kursus HAM"],["For officials, lawyers, and companies.","Untuk pejabat, pengacara, dan perusahaan."]]
  ],
  "dt": ["No donor list has been located on its website.","Daftar donatur belum ditemukan di situsnya."],
  "donors": [],
  "ds": null,
  "ck": [
   [1,["Ministry decree cited","Keputusan menteri tercantum"],1],
   [1,["14 August 1993","14 Agustus 1993"],0],
   [1,["Executive director named","Direktur eksekutif tercantum"],2],
   [1,["Full board for 2023 to 2027","Pengurus lengkap 2023 sampai 2027"],2],
   [1,["Three supervisors listed","Tiga pengawas tercantum"],2],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [[["It was set up by activists from the INFID network.","Dibentuk oleh aktivis dari jaringan INFID."],3]],
  "src": [
   ["ELSAM, about page","https://www.elsam.or.id/static/tentang-elsam"],
   ["ELSAM, court brief on the military law","https://elsam.or.id/storage/files/2/Amicus%20RUU%20TNI%20(1).pdf"],
   ["ELSAM, organization structure","https://www.elsam.or.id/static/struktur-organisasi"],
   ["ELSAM, history","https://www.elsam.or.id/en/static/history"]
  ],
  "logo": 1
 },
 {
  "id": "setara",
  "ab": "SETARA",
  "name": "SETARA Institute",
  "legal": "SETARA Institute for Democracy and Peace",
  "f": "law",
  "col": "#00a0c6",
  "web": "setara-institute.org",
  "since": 2005,
  "line": ["Publishes yearly counts of attacks on religious freedom.","Menerbitkan catatan tahunan pelanggaran kebebasan beragama."],
  "foc": ["Religious freedom, tolerance, and the rule of law","Kebebasan beragama, toleransi, dan negara hukum"],
  "facts": [
   [["Founded","Berdiri"],["14 October 2005, by 28 founders","14 Oktober 2005, oleh 28 pendiri"],1],
   [["Legal form","Bentuk hukum"],["Association (perkumpulan). Deed not located","Perkumpulan. Akta belum ditemukan"],1],
   [["Chair of the board","Ketua badan pengurus"],["Hendardi, also a founder","Hendardi, sekaligus pendiri"],0],
   [["Deputy chair","Wakil ketua"],["Bonar Tigor Naipospos","Bonar Tigor Naipospos"],3]
  ],
  "tot": null,
  "fin": null,
  "prog": [
   [["Religious freedom report","Laporan Kebebasan Beragama"],["Monitoring by region and type of violation.","Pemantauan menurut wilayah dan jenis pelanggaran."]],
   [["Security sector reform","Reformasi Sektor Keamanan"],["Work on Papua and human security.","Kajian tentang Papua dan keamanan insani."]],
   [["Business and rights","Bisnis dan HAM"],["Research on company conduct.","Riset tentang perilaku perusahaan."]]
  ],
  "dt": [
   "No donor list has been located. One of its older books thanks a German funder, whose full name we have not confirmed.",
   "Daftar donatur belum ditemukan. Salah satu buku lamanya berterima kasih kepada pendana dari Jerman, yang nama lengkapnya belum kami pastikan."
  ],
  "donors": [],
  "ds": 1,
  "ck": [
   [0.5,["Association, deed not located","Perkumpulan, akta belum ditemukan"],1],
   [1,["14 October 2005","14 Oktober 2005"],0],
   [1,["Chair named","Ketua tercantum"],0],
   [0.5,["Chair and deputy chair named","Ketua dan wakil ketua disebutkan"],3],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["A German funder is thanked in an older book","Pendana dari Jerman disebut dalam buku lama"],1],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["A 20-year performance report located, no yearly one","Laporan kinerja 20 tahun ditemukan, laporan tahunan belum"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [],
  "src": [
   ["SETARA Institute, about page","https://setara-institute.org/en/about-setara/"],
   [
    "SETARA Institute, book on the Constitutional Court",
    "http://setara-institute.org/wp-content/uploads/2014/11/10-Tahun-Mahkamah-Konstitusi-Perlindungan-Hak-Warga-Negara_Setara-Institute.pdf"
   ],
   ["SETARA Institute, 20-year performance report","https://setara-institute.org/publikasi/laporan-kinerja-20-tahun-setara-institute/"],
   ["SETARA Institute on Bonar Tigor Naipospos","https://setara-institute.org/bonar-tigor-naipospos/"]
  ],
  "logo": 1
 },
 {
  "id": "indef",
  "ab": "INDEF",
  "name": "INDEF",
  "legal": "Yayasan Lembaga Pengembangan Ekonomi dan Keuangan INDEF",
  "f": "res",
  "col": "#1c4e80",
  "web": "indef.or.id",
  "since": 1995,
  "line": ["An economics think tank often quoted on budgets, trade, and growth.","Lembaga riset ekonomi yang sering dikutip soal anggaran, perdagangan, dan pertumbuhan."],
  "foc": ["Economic and financial policy research","Riset kebijakan ekonomi dan keuangan"],
  "facts": [
   [["Founded","Berdiri"],["10 August 1995, in Jakarta","10 Agustus 1995, di Jakarta"],0],
   [["Legal form","Bentuk hukum"],["Foundation (yayasan). Deed not located","Yayasan. Akta belum ditemukan"],0],
   [["Executive director","Direktur eksekutif"],["Esther Sri Astuti","Esther Sri Astuti"],1],
   [["First director","Direktur pertama"],["Didik J. Rachbini, 1995 to 2000","Didik J. Rachbini, 1995 sampai 2000"],1]
  ],
  "tot": null,
  "fin": null,
  "prog": [
   [["Policy research","Riset Kebijakan"],["Studies on budgets, industry, trade, and food.","Kajian anggaran, industri, perdagangan, dan pangan."]],
   [["Digital economy center","Pusat Ekonomi Digital"],["Monthly briefs on small businesses and technology.","Ulasan bulanan tentang UMKM dan teknologi."]],
   [["Training","Pelatihan"],["Courses for researchers and officials.","Pelatihan bagi peneliti dan pejabat."]]
  ],
  "dt": [
   "INDEF says it has worked with donor institutions. We have not located a list with names.",
   "INDEF menyatakan pernah bekerja sama dengan lembaga donor. Daftar namanya belum kami temukan."
  ],
  "donors": [],
  "ds": 0,
  "ck": [
   [0.5,["Foundation, deed not located","Yayasan, akta belum ditemukan"],0],
   [1,["10 August 1995","10 Agustus 1995"],0],
   [1,["Executive director named","Direktur eksekutif tercantum"],1],
   [1,["Management and team page with biographies","Laman manajemen dan tim dengan biografi"],1],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [0.5,["Says it works with donor institutions, not named","Menyebut bekerja sama dengan lembaga donor, tanpa nama"],0],
   [0,["Not located yet","Belum ditemukan"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [0,["Not located yet","Belum ditemukan"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [],
  "src": [["INDEF, foundation page","https://indef.or.id/en/yayasan-indef/"],["INDEF, about page","https://indef.or.id/en/tentang-kami/"]],
  "logo": 1
 },
 {
  "id": "infid",
  "ab": "INFID",
  "name": "INFID",
  "legal": "International NGO Forum on Indonesian Development",
  "f": "gov",
  "col": "#35747f",
  "web": "infid.org",
  "since": 1985,
  "line": ["A forum of 80 member groups that has shadowed development policy since 1985.","Forum beranggotakan 80 organisasi yang mengawal kebijakan pembangunan sejak 1985."],
  "foc": ["Inequality, human rights, and fair development","Ketimpangan, HAM, dan pembangunan yang adil"],
  "facts": [
   [["Founded","Berdiri"],["1985","1985"],0],
   [["Members","Anggota"],["80 across Indonesia","80 di seluruh Indonesia"],0],
   [["Executive director","Direktur eksekutif"],["Siti Khoirun Ni'mah","Siti Khoirun Ni'mah"],1],
   [["Chair of supervisors","Ketua dewan pengawas"],["Dwi Rubiyanti Kholifah","Dwi Rubiyanti Kholifah"],1]
  ],
  "tot": null,
  "totn": ["Annual reports to 2025 are posted, but we have not read their accounts yet.","Laporan tahunan hingga 2025 tersedia, tetapi isi keuangannya belum kami baca."],
  "fin": null,
  "prog": [
   [["Inequality","Ketimpangan"],["Research and advocacy on fair economic policy.","Riset dan advokasi kebijakan ekonomi yang adil."]],
   [["Global goals","SDGs"],["Tracks the development goals in Indonesia.","Memantau pelaksanaan SDGs di Indonesia."]],
   [["Human rights","Hak Asasi Manusia"],["Pushes for rights in development policy.","Mendorong HAM dalam kebijakan pembangunan."]]
  ],
  "dt": [
   "Donors thanked in its 2023 annual report. Its partners page also shows the European Union, NED, KOICA, and UNDP.",
   "Donatur yang disebut dalam laporan tahunan 2023. Laman mitranya juga memuat Uni Eropa, NED, KOICA, dan UNDP."
  ],
  "donors": [["USAID","g"],["Australian Government","g"],["Embassy of the Netherlands","g"],["UK FCDO","g"],["Ford Foundation","f"],["Oxfam","n"]],
  "ds": 2,
  "ck": [
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["1985","1985"],0],
   [1,["Executive director named","Direktur eksekutif tercantum"],1],
   [1,["Board listed on its website","Dewan pengurus tercantum di situsnya"],1],
   [1,["Supervisors listed separately","Dewan pengawas tercantum terpisah"],1],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Six donors named in the 2023 report","Enam donatur disebut dalam laporan 2023"],2],
   [null,["Not checked yet","Belum diperiksa"],null],
   [1,["Posted up to 2025","Terbit hingga 2025"],0],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null],
   [null,["Not checked yet","Belum diperiksa"],null]
  ],
  "cases": null,
  "rec": [],
  "src": [
   ["INFID, annual report 2025 page","https://infid.org/en/news-from-us/649-laporan-tahunan-infid-2025"],
   ["INFID, organization structure","https://infid.org/struktur-organisasi/"],
   ["INFID, annual report 2023 page","https://infid.org/laporan-tahunan-infid-2023/"]
  ],
  "logo": 1
 }
];
