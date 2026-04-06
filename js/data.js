// Diseases Data (Expanded — batch review via Gemini, clinical-grade summaries)
const diseaseNodes = [
    {
        "id": "d_pneumonia",
        "name": "Pneumonia (CAP/HAP)",
        "type": "disease",
        "group": "Respiratory",
        "subGroup": "Infection",
        "desc": "폐 실질 조직에 발생하는 염증성 감염으로, 발열, 기침, 화농성 가래 및 호흡곤란이 주된 증상입니다. 지역사회 획득 폐렴(CAP)은 폐렴구균(S. pneumoniae)이 가장 흔하며, 병원 획득 폐렴(HAP)은 녹농균이나 MRSA와 같은 다제내성균의 비중이 높습니다. 진단을 위해 흉부 X-선 또는 CT에서 새로운 침윤 소견을 확인하며, 객담 및 혈액 배양 검사를 병행합니다. 환자의 중증도와 동반 질환에 따라 경험적 항생제를 즉시 투여하는 것이 예후에 결정적입니다."
    },
    {
        "id": "d_meningitis",
        "name": "Bacterial Meningitis",
        "type": "disease",
        "group": "CNS",
        "subGroup": "Infection",
        "desc": "뇌와 척수를 둘러싼 막에 발생하는 급성 화농성 염증으로, 고열, 심한 두통, 경부 강직이 3대 증상입니다. 연령대에 따라 폐렴구균, 수막구균, B군 연쇄상구균 등이 주요 원인균으로 작용합니다. 뇌척수액 검사를 통해 확진하며, 항생제의 뇌혈관장벽(BBB) 투과력을 고려하여 고용량의 항생제를 신속히 투여해야 합니다. 치료 지연 시 신경학적 후유증이나 사망 위험이 매우 높은 응급 질환입니다."
    },
    {
        "id": "d_endocarditis",
        "name": "Infective Endocarditis",
        "type": "disease",
        "group": "Cardiovascular",
        "subGroup": "Infection",
        "desc": "심장 판막이나 심내막에 세균이 증식하여 군락(Vegetation)을 형성하는 질환입니다. 지속적인 균혈증으로 인한 발열과 심잡음, 혈관 색전증에 의한 피부 반점 등이 특징적으로 나타납니다. 황색포도상구균과 녹색연쇄상구균이 가장 흔한 원인이며, 인공 판막이나 정맥 주사 약물 사용자에서 위험이 높습니다. 확진을 위해 반복적인 혈액 배양과 심초음파 검사가 필수적이며, 장기간의 고용량 정맥 항생제 치료가 필요합니다."
    },
    {
        "id": "d_uti",
        "name": "Urinary Tract Infection",
        "type": "disease",
        "group": "Genitourinary",
        "subGroup": "Infection",
        "desc": "요로계에 발생하는 감염으로, 하부 요로 감염인 방광염과 상부 요로 감염인 신우신염을 포함합니다. 대장균(E. coli)이 전체 원인의 80% 이상을 차지하며, 빈뇨, 배뇨통, 측복부 통증 및 발열이 동반됩니다. 단순 방광염은 단기 항생제 요법으로 호전되나, 신우신염은 전신 증상을 동반하므로 적절한 수액 요법과 항생제 투여가 필요합니다. 요로 결석이나 구조적 이상이 있는 경우 재발이 잦으며 복합 요로 감염으로 분류됩니다."
    },
    {
        "id": "d_skin",
        "name": "SSTI (Cellulitis/Abscess)",
        "type": "disease",
        "group": "Dermatologic",
        "subGroup": "Infection",
        "desc": "피부와 연조직에 발생하는 감염 질환으로, 봉와직염과 농양 등이 대표적입니다. A군 연쇄상구균과 황색포도상구균이 주요 원인균이며, 환부의 발적, 부종, 열감 및 통증을 유발합니다. 농양의 경우 절개 및 배농이 치료의 핵심이며, 전신 증상이 있거나 병변이 급격히 확산되는 경우 항생제 치료를 병행합니다. 괴사성 근막염과 같은 중증 감염은 신속한 수술적 제거와 강력한 항생제 투여가 생존에 필수적입니다."
    },
    {
        "id": "d_std",
        "name": "STIs (Gonorrhea/Chlamydia)",
        "type": "disease",
        "group": "Genitourinary",
        "subGroup": "Infection",
        "desc": "성적 접촉을 통해 전파되는 감염 질환으로, 임질균과 클라미디아가 가장 흔한 원인입니다. 요도염, 자궁경부염을 일으키며 화농성 분비물과 배뇨통을 유발하지만, 무증상인 경우도 많아 전파 위험이 높습니다. 적절히 치료하지 않을 경우 골반염, 불임, 자궁외 임신 등 심각한 합병증을 초래할 수 있습니다. 두 균주에 대한 동시 치료가 권장되며, 파트너에 대한 검사와 치료도 반드시 함께 이루어져야 합니다."
    },
    {
        "id": "d_tb",
        "name": "Tuberculosis",
        "type": "disease",
        "group": "Respiratory",
        "subGroup": "Mycobacterial",
        "desc": "결핵균에 의한 만성 감염 질환으로, 주로 폐를 침범하지만 전신 어디든 발생할 수 있습니다. 2주 이상의 기침, 가래, 야간 발한, 체중 감소가 전형적인 증상이며 공기 매개로 전파됩니다. 흉부 X-선과 객담 검사(도말, 배양, PCR)를 통해 진단하며, 다제 병용 요법(RIPE)을 최소 6개월 이상 꾸준히 복용해야 합니다. 치료 중단 시 내성균(MDR-TB)이 발생할 위험이 크므로 복약 순응도 관리가 매우 중요합니다."
    },
    {
        "id": "d_pud",
        "name": "Peptic Ulcer Disease",
        "type": "disease",
        "group": "Gastrointestinal",
        "subGroup": "Gastric",
        "desc": "위 또는 십이지장 점막이 손상되어 궤양이 형성되는 질환입니다. 헬리코박터 파일로리(H. pylori) 감염과 비스테로이드성 소염제(NSAIDs) 복용이 주요 원인입니다. 상복부 통증, 속쓰림, 소화불량이 나타나며 심한 경우 출혈이나 천공을 유발할 수 있습니다. 헬리코박터 제균을 위해 위산 분비 억제제와 두 가지 이상의 항생제를 병용하는 3제 또는 4제 요법을 시행합니다."
    },
    {
        "id": "d_cdiff",
        "name": "C. diff Colitis",
        "type": "disease",
        "group": "Gastrointestinal",
        "subGroup": "Enteric",
        "desc": "항생제 사용으로 장내 정상 세균총이 파괴된 후 C. difficile 균이 증식하여 발생하는 가막성 대장염입니다. 심한 설사, 복통, 발열을 유발하며 대변 내 독소 검사나 대장 내시경을 통해 진단합니다. 원인이 된 항생제 사용을 중단하고, 경구 반코마이신이나 피닥소마이신을 사용하여 치료합니다. 최근 재발률이 높아지고 있어 대변 이식술(FMT) 등이 대안으로 고려되기도 합니다."
    },
    {
        "id": "d_intraabd",
        "name": "Intra-abdominal Infection",
        "type": "disease",
        "group": "Gastrointestinal",
        "subGroup": "Enteric",
        "desc": "복강 내 장기의 천공이나 염증으로 인해 발생하는 감염으로, 복막염과 복강 내 농양을 포함합니다. 대장균과 같은 그람음성균과 박테로이데스와 같은 혐기성균이 함께 관찰되는 혼합 감염이 일반적입니다. 복통, 반동통, 복부 팽만 등이 나타나며 영상 의학적 검사로 진단합니다. 수술이나 배액술을 통한 감염원 제거가 가장 중요하며, 광범위 항생제를 병용 투여합니다."
    },
    {
        "id": "d_zoonotic",
        "name": "Zoonotic & Arthropod Infections",
        "type": "disease",
        "group": "Systemic",
        "subGroup": "Zoonotic",
        "desc": "동물이나 진드기, 벼룩 등 절지동물을 매개로 인간에게 전파되는 감염 질환군입니다. 브루셀라증, 라임병, 쯔쯔가무시병, 록키산 홍반열 등이 포함되며 각각 고유한 역학적 특징을 가집니다. 발열, 발진, 림프절 종대 등이 흔한 증상이며 야외 활동력 확인이 진단에 결정적입니다. 대부분 테트라사이클린계 항생제에 좋은 반응을 보이며, 조기 치료가 합병증 예방에 중요합니다."
    },
    {
        "id": "d_food",
        "name": "Foodborne Gastroenteritis",
        "type": "disease",
        "group": "Gastrointestinal",
        "subGroup": "Enteric",
        "desc": "오염된 음식이나 물을 섭취하여 발생하는 위장관 염증으로, 식중독이라고도 불립니다. 살모넬라, 캄필로박터, 비브리오 등 다양한 세균과 그 독소가 원인이 됩니다. 구토, 설사, 복통이 주 증상이며 대부분 수액 보충 등 보존적 치료로 호전됩니다. 다만, 고령자나 면역저하자에서 전신 감염으로 진행되거나 혈성 설사가 심한 경우 제한적으로 항생제를 사용합니다."
    },
    {
        "id": "d_tetanus",
        "name": "Tetanus",
        "type": "disease",
        "group": "CNS",
        "subGroup": "Toxin-mediated",
        "desc": "상처 부위에서 증식한 파상풍균이 내뿜는 신경 독소에 의해 발생하는 근육 강직 질환입니다. 아관긴급(입을 벌리지 못함), 후궁반장(몸이 뒤로 젖혀짐) 등 특징적인 근육 경련이 나타납니다. 치료를 위해 상처 부위 소독, 항독소 투여, 근이완제 사용 및 메트로니다졸 항생제 투여를 시행합니다. 예방 접종(DTaP)을 통한 면역 유지가 가장 확실한 방어 수단입니다."
    },
    {
        "id": "d_botulism",
        "name": "Botulism",
        "type": "disease",
        "group": "CNS",
        "subGroup": "Toxin-mediated",
        "desc": "보툴리눔 독소에 의해 신경전달물질인 아세틸콜린 방출이 차단되어 발생하는 이완성 마비 질환입니다. 복시, 연하곤란으로 시작하여 하행성 마비와 호흡근 마비로 이어지는 치명적인 응급 상황입니다. 오염된 통조림 섭취나 상처 감염을 통해 발생하며, 항독소 투여가 치료의 핵심입니다. 항생제는 균이 직접 증식하는 상처 보툴리눔 외에는 독소 방출을 조장할 수 있어 신중히 결정해야 합니다."
    },
    {
        "id": "d_pertussis",
        "name": "Pertussis (Whooping Cough)",
        "type": "disease",
        "group": "Respiratory",
        "subGroup": "Infection",
        "desc": "백일해균에 의한 급성 호흡기 감염으로, '흡' 소리가 나는 발작적인 기침이 특징입니다. 전염성이 매우 강하며 영유아에게는 치명적인 폐렴이나 뇌증을 유발할 수 있습니다. 초기 카타르기에 마크로라이드계 항생제를 투여하면 증상 완화와 전파 억제에 효과적입니다. 예방 접종을 통해 발생률이 감소했으나 최근 성인 및 청소년층에서 재유행하는 경향이 있습니다."
    },
    {
        "id": "d_syphilis",
        "name": "Syphilis",
        "type": "disease",
        "group": "Systemic",
        "subGroup": "Infection",
        "desc": "매독균에 의한 성매개 감염으로, 병기에 따라 다양한 전신 증상을 나타냅니다. 1기에는 무통성 궤양, 2기에는 전신 발진과 림프절 종대가 나타나며, 방치 시 신경매독이나 심혈관매독으로 진행됩니다. 혈청 검사(VDRL, RPR, FTA-ABS)를 통해 진단하며, 전 단계에서 페니실린 주사가 표준 치료법입니다. 페니실린 알레르기가 있는 경우 독시사이클린 등을 대안으로 고려할 수 있습니다."
    },
    {
        "id": "d_osteomyelitis",
        "name": "Osteomyelitis",
        "type": "disease",
        "group": "Musculoskeletal",
        "subGroup": "Infection",
        "desc": "뼈 조직에 발생하는 감염으로, 혈행성 파종이나 인접 조직의 감염 확산, 외상 등에 의해 발생합니다. 황색포도상구균이 가장 흔한 원인균이며, 환부의 통증, 부종, 발열이 나타납니다. 만성화될 경우 뼈의 괴사와 누공 형성을 초래하므로 장기간의 항생제 투여와 필요 시 수술적 소파술이 병행되어야 합니다. 당뇨병 환자의 발 감염에서 흔히 동반되므로 주의 깊은 관찰이 필요합니다."
    }
];

// Bacteria Data
const bacteriaNodes = [
    {
        "id": "s_aureus_mssa",
        "name": "S. aureus (MSSA)",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "메티실린 감수성 황색포도상구균으로, 피부 감염부터 심내막염, 폐렴까지 다양한 화농성 질환을 일으킵니다. 코아굴라아제 양성 반응을 보이며, 베타락탐 분해효소를 생성하지만 항포도상구균 페니실린에는 감수성이 있습니다. 나프실린이나 1세대 세팔로스포린(세파졸린)이 치료의 표준입니다. 강력한 독소와 효소를 분비하여 조직 파괴 능력이 뛰어난 주요 병원균입니다."
    },
    {
        "id": "s_aureus_mrsa",
        "name": "S. aureus (MRSA)",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "메티실린 내성 황색포도상구균으로, mecA 유전자에 의해 변형된 PBP2a를 생성하여 거의 모든 베타락탐계 항생제에 내성을 보입니다. 병원 내 감염의 주요 원인일 뿐만 아니라 지역사회에서도 괴사성 근막염이나 폐렴을 유발합니다. 반코마이신, 라인졸리드, 댑토마이신 등이 주요 치료 약제입니다. 다제내성 특성 때문에 치료 선택지가 제한적이며 예후가 불량할 수 있습니다."
    },
    {
        "id": "s_epidermidis",
        "name": "S. epidermidis",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "피부 상재균인 코아굴라아제 음성 포도상구균(CoNS)으로, 인공 삽입물 감염의 주요 원인균입니다. 바이오필름을 형성하여 카테터, 인공 판막, 인공 관절 표면에 부착하고 항생제 침투를 막습니다. 대부분 메티실린 내성을 가지고 있어 일차적으로 반코마이신 치료가 필요합니다. 독력은 낮으나 만성적인 저강도 감염을 유발하는 특징이 있습니다."
    },
    {
        "id": "s_pneumoniae",
        "name": "S. pneumoniae",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "폐렴구균으로 불리는 그람양성 쌍구균으로, 지역사회 획득 폐렴, 수막염, 중이염의 가장 흔한 원인입니다. 다당류 피막이 주요 독성 인자로 작용하여 면역 세포의 식균 작용을 회피합니다. 최근 페니실린 및 세팔로스포린에 대한 내성이 증가하고 있어 중증 감염 시 반코마이신 병용이 고려됩니다. 백신 접종을 통해 감염 및 중증 합병증을 효과적으로 예방할 수 있습니다."
    },
    {
        "id": "viridans_strep",
        "name": "Viridans streptococci",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "구강 내 상재하는 알파 용혈성 연쇄상구균 집단으로, 아급성 세균성 심내막염의 주요 원인균입니다. 치과 시술 등을 통해 혈류로 유입되어 손상된 심장 판막에 부착하여 증식합니다. 대부분 페니실린에 감수성이 높으나, 일부 내성 균주가 보고되고 있습니다. 덱스트란을 생성하여 치태 형성과 판막 부착을 돕는 병리 기전을 가집니다."
    },
    {
        "id": "s_pyogenes",
        "name": "Group A Strep (S. pyogenes)",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "A군 베타 용혈성 연쇄상구균으로, 인두염, 성홍열, 연조직염을 일으키는 강력한 병원균입니다. M 단백질과 다양한 외독소를 분비하여 급격한 조직 파괴와 독성 쇼크 증후군을 유발할 수 있습니다. 감염 후 합병증으로 류마티스열이나 사구체신염이 나타날 수 있어 적절한 항생제 치료가 필수적입니다. 페니실린에 대한 감수성이 여전히 매우 잘 유지되고 있습니다."
    },
    {
        "id": "s_agalactiae",
        "name": "Group B Strep (S. agalactiae)",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "B군 연쇄상구균으로, 여성의 질 내에 상재하다가 분만 시 신생아에게 전파되어 수막염과 패혈증을 일으킵니다. 고령자나 당뇨 환자에서도 피부 감염 및 균혈증의 원인이 됩니다. 임신 후기 선별 검사를 통해 보균 여부를 확인하며, 분만 중 예방적 항생제 투여로 신생아 감염을 방지합니다. 일차 선택 약제는 페니실린 또는 앰피실린입니다."
    },
    {
        "id": "enterococcus",
        "name": "Enterococcus",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Cocci",
        "desc": "장내 상재균인 장구균으로, 요로 감염, 담도염, 심내막염을 주로 유발합니다. 세팔로스포린에 고유 내성을 가지며, 환경 변화에 강해 병원 내 생존력이 높습니다. E. faecalis는 앰피실린에 감수성이 있는 경우가 많으나, E. faecium은 다제내성(VRE)인 경우가 흔합니다. 반코마이신 내성 장구균(VRE) 감염 시 라인졸리드나 댑토마이신을 사용합니다."
    },
    {
        "id": "b_anthracis",
        "name": "Bacillus anthracis",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "탄저병을 일으키는 포자 형성 그람양성 막대균으로, 생물학적 무기로도 분류되는 고위험 병원체입니다. 피부 탄저, 흡입 탄저, 위장관 탄저의 세 가지 형태로 나타나며 흡입 시 치사율이 매우 높습니다. 부종 독소와 치사 독소를 분비하여 심각한 조직 손상과 쇼크를 유발합니다. 시프로플록사신이나 독시사이클린이 주요 치료 및 예방 약제로 사용됩니다."
    },
    {
        "id": "b_cereus",
        "name": "Bacillus cereus",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "토양에 널리 분포하는 포자 형성균으로, 주로 식중독을 유발합니다. 볶음밥 등을 실온 방치할 때 생성되는 내열성 독소에 의한 구토형과, 장내에서 생성되는 독소에 의한 설사형이 있습니다. 대부분 자가 제한적이지만, 면역저하자에서는 안구염이나 패혈증 등 침습적 감염을 일으키기도 합니다. 침습적 감염 시에는 반코마이신이나 아미노글리코사이드 처방이 필요합니다."
    },
    {
        "id": "l_monocytogenes",
        "name": "L. monocytogenes",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "저온에서도 증식 가능한 그람양성 막대균으로, 오염된 유제품이나 육류를 통해 감염됩니다. 임산부, 신생아, 면역저하자에서 수막염과 패혈증을 일으키는 주요 원인균입니다. 세포 내 기생 세균으로 세포성 면역이 저하된 환자에게 특히 위험합니다. 앰피실린이 일차 선택 약제이며, 세팔로스포린에는 효과가 없다는 점이 임상적으로 매우 중요합니다."
    },
    {
        "id": "c_diphtheriae",
        "name": "C. diphtheriae",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "디프테리아를 일으키는 곤봉 모양의 균으로, 인두에 회백색 위막을 형성하여 기도를 폐쇄할 수 있습니다. 강력한 외독소를 분비하여 심근염과 신경 마비를 유발하는 것이 치명적입니다. 항독소 투여와 항생제(페니실린, 에리스로마이신) 치료를 병행합니다. DTaP 백신 보급 이후 발생이 급감했으나 집단 면역이 낮은 곳에서 유행할 수 있습니다."
    },
    {
        "id": "c_difficile",
        "name": "C. difficile",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "혐기성 포자 형성균으로, 항생제 관련 설사와 가막성 대장염의 원인입니다. 독소 A(장독소)와 독소 B(세포독소)를 분비하여 장 점막을 파괴하고 염증을 유도합니다. 포자 상태로 환경에서 장기간 생존하며 알코올 소독제에 저항성이 있어 접촉 주의가 필요합니다. 경구 반코마이신이나 피닥소마이신이 표준 치료제입니다."
    },
    {
        "id": "c_perfringens",
        "name": "C. perfringens",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "가스 괴저(Gas gangrene)를 일으키는 혐기성 포자 형성균으로, 외상 부위에서 급격히 증식합니다. 알파 독소를 분비하여 세포막을 파괴하고 조직 괴사와 가스 형성을 유발합니다. 진행 속도가 매우 빨라 신속한 수술적 절제와 고용량 항생제(페니실린+클린다마이신) 투여가 생존을 좌우합니다. 드물게 오염된 육류 섭취를 통한 식중독의 원인이 되기도 합니다."
    },
    {
        "id": "c_tetani",
        "name": "C. tetani",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "파상풍을 일으키는 혐기성균으로, 흙이나 먼지에 포자 상태로 존재하다 상처를 통해 침입합니다. 테타노스파스민이라는 강력한 신경 독소를 분비하여 억제성 신경전달물질의 방출을 차단합니다. 이로 인해 전신 근육의 강직성 경련이 발생하며, 사망률이 높습니다. 치료 시 메트로니다졸이 페니실린보다 선호되는데, 이는 페니실린의 GABA 억제 효과 때문입니다."
    },
    {
        "id": "c_botulinum",
        "name": "C. botulinum",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Rods",
        "desc": "보툴리눔 독소증을 일으키는 혐기성균으로, 자연계에서 가장 강력한 독소 중 하나를 생성합니다. 독소는 신경근 접합부에서 아세틸콜린 방출을 막아 이완성 마비를 유발합니다. 통조림의 부적절한 멸균이나 꿀(영아 보툴리눔) 등이 주요 감염원입니다. 항독소 투여가 가장 중요한 치료이며, 항생제는 균의 사멸 시 독소 방출을 늘릴 수 있어 주의가 필요합니다."
    },
    {
        "id": "actinomyces",
        "name": "Actinomyces",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Branching",
        "desc": "구강과 위장관에 상재하는 혐기성 분지형 균으로, 방선균증을 일으킵니다. 주로 치과 시술이나 외상 후 안면부와 턱에 단단한 농양과 누공을 형성합니다. 고름 속에 '유황 과립'이라 불리는 특징적인 균 덩어리가 관찰됩니다. 페니실린에 매우 잘 반응하지만, 조직 침투를 위해 수개월 이상의 장기 투여가 필요합니다."
    },
    {
        "id": "nocardia",
        "name": "Nocardia",
        "type": "bacteria",
        "group": "Gram (+)",
        "subGroup": "Branching",
        "desc": "토양에 존재하는 호기성 분지형 균으로, 약한 항산성(Weakly acid-fast)을 띱니다. 주로 면역저하자에서 흡입을 통해 폐렴을 일으키며, 혈류를 타고 뇌농양을 형성하는 경향이 강합니다. 진단을 위해 특수 배양과 염색이 필요하며, 치료에는 TMP-SMX가 일차적으로 사용됩니다. 치료 기간이 매우 길며 재발 방지를 위한 모니터링이 중요합니다."
    },
    {
        "id": "n_meningitidis",
        "name": "N. meningitidis",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Cocci",
        "desc": "수막구균으로 불리는 그람음성 쌍구균으로, 유행성 뇌수막염과 전격성 패혈증의 원인입니다. 비말을 통해 전파되며, 급격한 자반성 발진과 부신 출혈(Waterhouse-Friderichsen 증후군)을 동반할 수 있습니다. 보균자와 접촉 시 예방적 항생제(리팜핀, 시프로플록사신) 투여가 권고됩니다. 3세대 세팔로스포린이 표준 치료제이며, 백신으로 예방 가능합니다."
    },
    {
        "id": "n_gonorrhoeae",
        "name": "N. gonorrhoeae",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Cocci",
        "desc": "임질을 일으키는 그람음성 쌍구균으로, 요도와 자궁경부 점막을 침범합니다. 섬모(Pili)를 이용해 상피세포에 부착하며 항원 변이가 심해 반복 감염이 가능합니다. 최근 퀴놀론 및 아지스로마이신 내성이 심각하여 세프트리악손 주사가 일차 치료로 권장됩니다. 파종성 감염 시 관절염이나 피부 병변을 유발할 수 있습니다."
    },
    {
        "id": "m_catarrhalis",
        "name": "M. catarrhalis",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Cocci",
        "desc": "호흡기 점막에 상재하는 그람음성 쌍구균으로, 중이염, 부비동염, COPD 급성 악화의 주요 원인입니다. 거의 모든 균주가 베타락탐 분해효소를 생성하므로 단순 아목시실린에는 내성을 보입니다. 아목시실린-클라불란산(오그멘틴)이나 2, 3세대 세팔로스포린에 잘 반응합니다. 소아와 고령자에서 임상적 중요성이 높은 병원균입니다."
    },
    {
        "id": "h_influenzae",
        "name": "H. influenzae",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Coccobacilli",
        "desc": "그람음성 구간균으로, 피막 유무에 따라 분류됩니다. b형 피막균(Hib)은 소아에서 수막염과 후두개염을 일으키는 치명적 균이었으나 백신 도입 후 급감했습니다. 비피막형 균주는 성인에서 부비동염, 기관지염, 폐렴을 흔히 유발합니다. 약 20-40%가 베타락탐 분해효소를 생성하므로 내성 패턴 확인이 필요합니다."
    },
    {
        "id": "b_pertussis",
        "name": "Bordetella pertussis",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Coccobacilli",
        "desc": "백일해를 일으키는 작은 그람음성 간균으로, 호흡기 섬모에 부착하여 독소를 분비합니다. 백일해 독소는 세포 내 cAMP를 증가시켜 점막 분비를 늘리고 기침 반사를 자극합니다. 전염성이 매우 높으며 특징적인 발작성 기침 단계를 거칩니다. 마크로라이드계 항생제가 균 배출을 줄이는 데 효과적입니다."
    },
    {
        "id": "brucella",
        "name": "Brucella",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Coccobacilli",
        "desc": "인수공통감염병인 브루셀라증의 원인균으로, 가축과의 접촉이나 살균되지 않은 유제품을 통해 감염됩니다. 파상열(Undulant fever), 발한, 관절통이 특징이며 만성적인 육아종성 염증을 유발합니다. 세포 내 기생균이므로 장기간의 병합 항생제 요법(독시사이클린+리팜핀 등)이 필수적입니다. 치료가 불충분할 경우 재발이 잦은 까다로운 균입니다."
    },
    {
        "id": "y_pestis",
        "name": "Yersinia pestis",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Coccobacilli",
        "desc": "흑사병(페스트)의 원인균으로, 벼룩에 물려 전파되거나 비말을 통해 폐 페스트를 일으킵니다. 림프절 부종(가래톳), 패혈증, 폐렴을 유발하며 진행이 매우 빠르고 치명적입니다. 안전핀 모양의 염색 소견이 특징적입니다. 아미노글리코사이드(스트렙토마이신, 젠타마이신)가 전통적인 일차 치료제입니다."
    },
    {
        "id": "e_coli",
        "name": "E. coli",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "장내 정상 세균총의 핵심이나, 요로 감염, 복강 내 감염, 패혈증의 가장 흔한 원인균이기도 합니다. 특정 균주(EHEC)는 시가 독소를 생성하여 혈성 설사와 용혈성 요독 증후군(HUS)을 유발합니다. 최근 ESBL 생성 균주가 증가하여 3세대 세팔로스포린 내성이 임상적 문제가 되고 있습니다. 카바페넴이나 베타락탐 분해효소 억제제 복합제가 치료에 사용됩니다."
    },
    {
        "id": "k_pneumoniae",
        "name": "K. pneumoniae",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "두꺼운 피막을 가진 그람음성 간균으로, 폐렴, 요로 감염, 간농양을 주로 일으킵니다. 알코올 중독자나 당뇨 환자에서 괴사성 폐렴을 유발하며 '벽돌색 젤리' 같은 가래가 특징입니다. 카바페넴 분해효소(KPC)를 생성하는 내성균(CRE)의 확산이 전 세계적인 보건 위협이 되고 있습니다. 다제내성 시 콜리스틴이나 새로운 복합 항생제가 필요합니다."
    },
    {
        "id": "citrobacter",
        "name": "Citrobacter / Serratia",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "장내세균과에 속하는 기회감염균으로, 주로 병원 내 폐렴과 요로 감염을 일으킵니다. Serratia는 붉은 색소를 생성하는 특징이 있어 배양 시 식별이 용이합니다. AmpC 베타락탐 분해효소를 유도할 수 있어 치료 중 3세대 세팔로스포린에 내성이 생길 수 있습니다. 따라서 중증 감염 시에는 처음부터 카바페넴이나 4세대 세팔로스포린 사용이 권장됩니다."
    },
    {
        "id": "enterobacter_c",
        "name": "Enterobacter cloacae",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "병원 내 감염의 주요 원인균 중 하나로, 인공호흡기 관련 폐렴과 혈류 감염을 자주 일으킵니다. AmpC 효소를 내재적으로 보유하고 있어 3세대 세팔로스포린 사용 시 내성이 발현될 위험이 큽니다. 최근에는 카바페넴 내성(CRE) 균주도 빈번히 보고되고 있습니다. 4세대 세팔로스포린(세페핌)이나 카바페넴이 주요 치료 옵션입니다."
    },
    {
        "id": "proteus",
        "name": "Proteus",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "요소분해효소(Urease)를 생성하여 소변을 알칼리화시키는 특징이 있는 그람음성 간균입니다. 이로 인해 마그네슘 암모늄 인산석(Struvite) 결석이 형성되어 복합 요로 감염을 유발합니다. 배양 시 배지 표면을 덮는 파상 성장(Swarming) 현상을 보입니다. 대부분의 항생제에 감수성이 좋으나 니트로푸란토인에는 고유 내성이 있습니다."
    },
    {
        "id": "salmonella",
        "name": "Salmonella",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "장티푸스를 일으키는 S. typhi와 식중독을 일으키는 비장티푸스성 살모넬라로 나뉩니다. 오염된 음식이나 물을 통해 감염되며 장 점막을 침범하여 염증을 유발합니다. 장티푸스는 고열, 복통, 상대적 서맥이 특징이며 전신 패혈증으로 진행될 수 있습니다. 비장티푸스성은 대개 보존적 치료를 하나, 고위험군에서는 퀴놀론이나 3세대 세팔로스포린을 사용합니다."
    },
    {
        "id": "shigella",
        "name": "Shigella",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "세균성 이질의 원인균으로, 매우 적은 양(10-100개)으로도 감염을 일으키는 강한 전염성을 가집니다. 대장 점막을 침범하여 궤양을 형성하고 혈성 점액변과 이급후증(Tenesmus)을 유발합니다. 시가 독소를 분비하여 용혈성 요독 증후군을 일으킬 수 있습니다. 전파 방지와 증상 완화를 위해 항생제(퀴놀론, 아지스로마이신) 치료가 권장됩니다."
    },
    {
        "id": "v_cholerae",
        "name": "Vibrio cholerae",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "콜레라를 일으키는 쉼표 모양의 균으로, 오염된 해산물이나 물을 통해 전파됩니다. 콜레라 독소가 장 상피세포의 cAMP를 높여 대량의 수분과 전해질을 분비하게 합니다. '쌀뜨물' 같은 폭발적인 수양성 설사가 특징이며, 급격한 탈수로 사망에 이를 수 있습니다. 수액 보충이 가장 중요하며, 독시사이클린 등 항생제는 유병 기간을 단축시킵니다."
    },
    {
        "id": "c_jejuni",
        "name": "C. jejuni",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "갈매기 날개 모양의 미호기성 균으로, 전 세계적으로 가장 흔한 세균성 장염의 원인 중 하나입니다. 덜 익힌 가금류 섭취가 주요 경로이며, 혈성 설사와 심한 복통을 유발합니다. 감염 후 합병증으로 자가면역 반응에 의한 길랭-바레 증후군이 발생할 수 있습니다. 증상이 심한 경우 아지스로마이신이나 퀴놀론으로 치료합니다."
    },
    {
        "id": "pseudomonas_a",
        "name": "P. aeruginosa",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "녹농균으로 불리는 대표적인 병원 내 기회감염균으로, 습한 환경에서 잘 자랍니다. 폐렴, 요로 감염, 화상 부위 감염, 패혈증을 일으키며 다제내성(MDR)인 경우가 많습니다. 고유의 내성 기전과 바이오필름 형성 능력이 뛰어나 치료가 매우 까다롭습니다. 항녹농균 활성이 있는 특정 베타락탐(타조신, 세프타지딤, 카바페넴)이나 아미노글리코사이드가 필요합니다."
    },
    {
        "id": "acinetobacter_b",
        "name": "Acinetobacter baumannii",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "병원 환경에서 장기간 생존하는 다제내성균의 대명사로, 중환자실 감염의 주요 원인입니다. 인공호흡기 관련 폐렴과 혈류 감염을 주로 일으키며, 카바페넴 내성(CRAB) 비율이 매우 높습니다. 치료를 위해 콜리스틴, 티게사이클린 또는 고용량 설박탐 병합 요법이 사용됩니다. 최근에는 새로운 항생제인 세피데로콜 등이 대안으로 주목받고 있습니다."
    },
    {
        "id": "stenotrophomonas_m",
        "name": "Stenotrophomonas maltophilia",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "광범위 항생제(특히 카바페넴) 사용 환자에서 발생하는 기회감염균입니다. 카바페넴을 분해하는 효소를 고유하게 가지고 있어 카바페넴에 내성을 보입니다. 면역저하자의 폐렴이나 카테터 관련 혈류 감염을 주로 일으킵니다. TMP-SMX가 일차 치료제이며, 내성 시 레보플록사신이나 미노사이클린 등을 고려합니다."
    },
    {
        "id": "h_pylori",
        "name": "H. pylori",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Rods",
        "desc": "위 점막에 서식하는 나선형 균으로, 요소분해효소를 분비하여 위산을 중화하며 생존합니다. 만성 위염, 위궤양, 십이지장 궤양의 주원인이며 위암의 주요 위험 인자입니다. 전 세계 인구의 절반 가량이 감염되어 있는 것으로 추정됩니다. 제균 치료를 위해 PPI와 항생제(클라리스로마이신, 아목시실린, 메트로니다졸 등) 복합 요법을 시행합니다."
    },
    {
        "id": "b_fragilis",
        "name": "Bacteroides fragilis",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Anaerobes",
        "desc": "장내 정상 세균총 중 가장 비중이 높은 혐기성균으로, 복강 내 감염과 농양 형성의 주범입니다. 다당류 피막이 면역 반응을 자극하여 농양 형성을 촉진합니다. 베타락탐 분해효소를 생성하므로 단순 페니실린에는 내성을 보입니다. 메트로니다졸, 카바페넴, 또는 베타락탐 분해효소 억제제 복합제(타조신 등)가 치료에 효과적입니다."
    },
    {
        "id": "fusobacterium",
        "name": "Fusobacterium",
        "type": "bacteria",
        "group": "Gram (-)",
        "subGroup": "Anaerobes",
        "desc": "구강과 위장관에 상재하는 뾰족한 모양의 혐기성균입니다. 구강 내 감염, 흡인성 폐렴, 복강 내 감염에 관여합니다. 특징적으로 구강 감염 후 내경정맥 혈전염과 패혈성 색전증을 일으키는 '르미에르 증후군'의 원인이 됩니다. 페니실린이나 메트로니다졸에 감수성이 좋으나, 최근 일부 내성 균주가 보고되고 있습니다."
    },
    {
        "id": "m_pneumoniae",
        "name": "Mycoplasma pneumoniae",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "No cell wall",
        "desc": "세포벽이 없는 초소형 세균으로, 지역사회 획득 비정형 폐렴의 주요 원인입니다. 세포벽이 없으므로 베타락탐계 항생제(페니실린, 세팔로스포린)에 고유 내성을 가집니다. 주로 청소년과 젊은 성인에서 유행하며, 마른 기침과 전신 권태감이 오래 지속되는 '보행성 폐렴'을 일으킵니다. 마크로라이드, 퀴놀론, 테트라사이클린계 항생제로 치료합니다."
    },
    {
        "id": "c_trachomatis",
        "name": "C. trachomatis",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Intracellular",
        "desc": "세포 내 기생 세균으로, 가장 흔한 세균성 성매개 감염병인 클라미디아의 원인입니다. 비임균성 요도염과 자궁경부염을 일으키며, 무증상 감염이 많아 전파가 쉽습니다. 방치 시 골반염과 불임을 유발하며, 분만 시 신생아에게 결막염이나 폐렴을 일으킬 수 있습니다. 아지스로마이신 단회 투여나 독시사이클린 1주일 요법으로 완치 가능합니다."
    },
    {
        "id": "c_pneumoniae",
        "name": "C. pneumoniae / psittaci",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Intracellular",
        "desc": "비정형 폐렴을 일으키는 세포 내 기생균들입니다. C. pneumoniae는 인간 간 전파를 통해 경증 폐렴과 기관지염을 유발합니다. C. psittaci는 조류와의 접촉을 통해 감염되는 인수공통감염병(앵무병)의 원인으로, 중증 폐렴과 간비종대를 동반할 수 있습니다. 진단이 까다로워 경험적으로 마크로라이드나 독시사이클린을 사용합니다."
    },
    {
        "id": "r_rickettsii",
        "name": "Rickettsia rickettsii",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Intracellular",
        "desc": "진드기에 물려 전파되는 록키산 홍반열의 원인균입니다. 혈관 내피세포를 침범하여 전신적인 혈관염을 유발하며, 손발바닥에서 시작해 몸통으로 퍼지는 발진이 특징입니다. 조기에 치료하지 않으면 다장기 부전으로 사망할 수 있는 위험한 질환입니다. 독시사이클린이 표준 치료제이며, 의심되는 즉시 투여를 시작해야 합니다."
    },
    {
        "id": "c_burnetii",
        "name": "Coxiella burnetii",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Intracellular",
        "desc": "Q열의 원인균으로, 가축의 분변이나 태반 등에 오염된 먼지를 흡입하여 감염됩니다. 급성기에는 고열과 폐렴, 간염 증상이 나타나며, 만성으로 진행 시 배양 음성 심내막염을 일으킵니다. 환경 저항성이 매우 강해 포자 유사 상태로 오래 생존할 수 있습니다. 독시사이클린이 주된 치료제이며 만성 감염 시에는 장기간 투여가 필요합니다."
    },
    {
        "id": "l_pneumophila",
        "name": "Legionella pneumophila",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Poor staining",
        "desc": "냉각탑, 샤워기 등 수계 환경에 서식하는 그람음성균으로, 에어로졸 흡입을 통해 감염됩니다. 중증 폐렴(레지오넬라병)과 경증의 독감 유사 질환(폰티악열)을 일으킵니다. 고령자나 흡연자에게 위험하며, 저나트륨혈증과 위장관 증상이 동반되는 경우가 많습니다. 마크로라이드(아지스로마이신)나 호흡기 퀴놀론(레보플록사신)으로 치료합니다."
    },
    {
        "id": "t_pallidum",
        "name": "Treponema pallidum",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Spirochetes",
        "desc": "매독을 일으키는 나선균으로, 일반적인 배양이 불가능하여 혈청 검사로 진단합니다. 성적 접촉이나 태반을 통해 전파되며 전신을 침범하는 만성 감염을 유발합니다. 1기 하감, 2기 발진, 3기 고무종 및 신경매독의 단계를 거칩니다. 수십 년간의 사용에도 불구하고 페니실린에 대한 감수성이 완벽하게 유지되고 있는 특이한 균입니다."
    },
    {
        "id": "b_burgdorferi",
        "name": "Borrelia burgdorferi",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Spirochetes",
        "desc": "진드기에 의해 전파되는 라임병의 원인균입니다. 초기에는 특징적인 과녁 모양의 유주성 홍반이 나타나며, 진행 시 관절염, 안면 마비, 심장 차단 등을 유발합니다. 북미와 유럽에서 흔하며 국내에서도 발생 보고가 있습니다. 초기에는 독시사이클린이나 아목시실린으로 치료하며, 신경계 침범 시에는 세프트리악손 주사가 필요합니다."
    },
    {
        "id": "leptospira",
        "name": "Leptospira",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Spirochetes",
        "desc": "렙토스피라증의 원인균으로, 야생 동물의 소변에 오염된 물이나 토양을 통해 상처로 침입합니다. 발열, 근육통, 결막 충혈이 나타나며 심한 경우 황달, 신부전, 폐출혈을 동반하는 '웨일 증후군'으로 진행됩니다. 홍수 직후 야외 활동 시 감염 위험이 높습니다. 경증에는 독시사이클린을, 중증에는 페니실린이나 세프트리악손을 사용합니다."
    },
    {
        "id": "m_tuberculosis",
        "name": "M. tuberculosis",
        "type": "bacteria",
        "group": "Atypical",
        "subGroup": "Acid-Fast",
        "desc": "결핵을 일으키는 항산균으로, 세포벽에 미콜산이 많아 일반 그람 염색이 되지 않습니다. 산소가 풍부한 폐 상엽에서 주로 증식하며, 대식세포 내에서 생존하는 능력이 탁월합니다. 매우 느리게 증식하므로 항생제를 장기간 투여해야 사멸합니다. 리팜핀, 이소니아지드, 피라진아미드, 에탐부톨(RIPE)이 표준 1차 치료 조합입니다."
    }
];

// Antibiotics Data
const antibioticNodes = [
    {
        "id": "penicillin_g",
        "name": "Penicillin G / V",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Penicillin",
        "desc": "최초의 항생제로, 세균 세포벽 합성을 억제하여 살균 작용을 합니다. 매독, A군 및 B군 연쇄상구균 감염, 가스 괴저병 등에 여전히 일차 선택 약제입니다. Penicillin G는 주사용, V는 경구용입니다. 베타락탐 분해효소에 매우 취약하여 황색포도상구균 등에는 효과가 제한적입니다."
    },
    {
        "id": "nafcillin",
        "name": "Nafcillin / Methicillin",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Penicillin",
        "desc": "포도상구균의 베타락탐 분해효소에 저항성을 갖도록 설계된 항포도상구균 페니실린입니다. MSSA에 의한 중증 감염(심내막염, 골수염 등) 치료의 표준 약제입니다. 신장 배설이 아닌 간 배설 위주이므로 신기능 저하 환자에서 용량 조절이 필요 없는 경우가 많습니다. MRSA에는 효과가 없습니다."
    },
    {
        "id": "amoxicillin",
        "name": "Amoxicillin / Ampicillin",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Penicillin",
        "desc": "페니실린보다 그람음성균 커버 범위가 넓어진 아미노페니실린 계열입니다. 장구균(Enterococcus)과 리스테리아 감염에 중요한 약제입니다. 소아의 중이염, 부비동염 및 단순 요로 감염에 흔히 사용됩니다. 베타락탐 분해효소에 의해 쉽게 파괴되므로 종종 억제제와 복합제로 사용됩니다."
    },
    {
        "id": "piperacillin",
        "name": "Piperacillin / Ticarcillin",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Penicillin",
        "desc": "녹농균(Pseudomonas)에 활성을 가진 광범위 페니실린입니다. 주로 그람음성 간균에 강력한 효과를 보이며, 병원 내 감염 치료에 중요한 역할을 합니다. 단독으로는 베타락탐 분해효소에 취약하여 현재는 거의 타조박탐과의 복합제(타조신) 형태로만 사용됩니다."
    },
    {
        "id": "augmentin",
        "name": "Augmentin (Amox/Clav)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Penicillin + Blactamase",
        "desc": "아목시실린과 베타락탐 분해효소 억제제인 클라불란산의 복합제입니다. 내성균인 H. influenzae, M. catarrhalis 및 황색포도상구균(MSSA)에 효과적입니다. 구강 내 혐기성균에도 활성이 있어 흡인성 폐렴이나 동물 교상 치료에도 널리 쓰입니다. 경구 투여가 가능하여 외래에서 가장 흔히 처방되는 광범위 항생제 중 하나입니다."
    },
    {
        "id": "tazocin",
        "name": "Tazocin (Pip/Taz)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Penicillin + Blactamase",
        "desc": "피페라실린과 타조박탐의 복합제로, 병원 내 감염 치료의 핵심적인 주사제입니다. 녹농균을 포함한 그람음성균, 그람양성균, 그리고 혐기성균까지 커버하는 매우 넓은 스펙트럼을 가집니다. 호중구 감소성 발열, 복합 복강 내 감염, 중증 폐렴의 경험적 치료에 일차적으로 선택됩니다."
    },
    {
        "id": "cefazolin",
        "name": "Cefazolin (1st Gen)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin",
        "desc": "1세대 세팔로스포린으로, MSSA와 연쇄상구균 등 그람양성균에 강력한 효과를 보입니다. 수술 전 예방적 항생제로 가장 널리 사용되는 약제입니다. 일부 그람음성균(E. coli, Klebsiella)에도 효과가 있으나 뇌혈관장벽을 통과하지 못해 수막염에는 사용할 수 없습니다."
    },
    {
        "id": "cefuroxime",
        "name": "Cefuroxime (2nd Gen)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin",
        "desc": "2세대 세팔로스포린으로, 1세대에 비해 그람음성균(H. influenzae 등) 커버리지가 확장되었습니다. 지역사회 획득 호흡기 감염 치료에 흔히 사용됩니다. 같은 세대의 세폭시틴(Cefoxitin) 등은 혐기성균에도 활성이 있어 복강 내 수술 예방적 항생제로 쓰이기도 합니다."
    },
    {
        "id": "ceftriaxone",
        "name": "Ceftriaxone (3rd Gen)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin",
        "desc": "3세대 세팔로스포린의 대표 주자로, 긴 반감기(1일 1회 투여)와 우수한 뇌척수액 침투력이 특징입니다. 수막염, 임질, 신우신염, 중증 폐렴 등 수많은 감염 질환의 표준 치료제입니다. 녹농균과 장구균에는 효과가 없으며, 담즙 정체 부작용이 나타날 수 있습니다."
    },
    {
        "id": "ceftazidime",
        "name": "Ceftazidime (3rd Gen)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin",
        "desc": "3세대 세팔로스포린 중 녹농균에 특화된 약제입니다. 다른 3세대 약제와 달리 그람양성균(포도상구균 등)에 대한 효과는 매우 약합니다. 주로 녹농균 감염이 의심되는 병원 내 감염이나 호중구 감소성 발열 환자에게 투여됩니다."
    },
    {
        "id": "ceftazidime_avibactam",
        "name": "Ceftazidime-avibactam",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin + Blactamase",
        "desc": "세프타지딤에 새로운 광범위 억제제인 아비박탐을 결합한 약제입니다. 카바페넴 내성 장내세균(CRE) 중 KPC 생성균에 강력한 효과를 보입니다. 다제내성 녹농균 감염 치료에도 중요한 옵션입니다. 기존 항생제로 치료가 어려운 난치성 그람음성균 감염의 구원 투수 역할을 합니다."
    },
    {
        "id": "ceftolozane_tazobactam",
        "name": "Ceftolozane-tazobactam",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin + Blactamase",
        "desc": "새로운 세팔로스포린과 타조박탐의 복합제로, 특히 다제내성 녹농균에 현존하는 약제 중 가장 강력한 활성을 보입니다. 복잡성 요로 감염과 복강 내 감염 치료에 승인되었습니다. 카바페넴 내성균 중 일부 메탈로-베타락탐분해효소(MBL) 생성균에는 효과가 없으므로 주의가 필요합니다."
    },
    {
        "id": "cefepime",
        "name": "Cefepime (4th Gen)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin",
        "desc": "4세대 세팔로스포린으로, 3세대의 그람음성균 활성과 1세대의 그람양성균 활성을 모두 갖춘 광범위 항생제입니다. 녹농균에 우수한 효과를 보이며, AmpC 효소를 생성하는 균주에도 비교적 안정적입니다. 중증 병원 내 감염 및 호중구 감소성 발열의 일차 치료제로 자주 사용됩니다."
    },
    {
        "id": "ceftaroline",
        "name": "Ceftaroline (5th Gen)",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin",
        "desc": "5세대 세팔로스포린으로, 세팔로스포린 중 유일하게 MRSA에 활성을 가집니다. MRSA의 변형된 PBP2a에 높은 결합력을 갖도록 설계되었습니다. 주로 MRSA에 의한 피부 연조직 감염과 지역사회 획득 폐렴에 사용됩니다. 녹농균에는 효과가 없다는 점이 다른 광범위 세팔로스포린과 다릅니다."
    },
    {
        "id": "cefiderocol",
        "name": "Cefiderocol",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Cephalosporin",
        "desc": "세균의 철분 흡수 시스템을 이용해 세포 내로 침투하는 '트로이 목마' 기전의 새로운 항생제입니다. 카바페넴 내성 아시네토박터(CRAB)를 포함한 거의 모든 다제내성 그람음성균에 활성을 보입니다. 기존 약제에 내성을 보이는 난치성 그람음성균 감염의 최후 보루 중 하나입니다."
    },
    {
        "id": "meropenem",
        "name": "Meropenem / Imipenem",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Carbapenem",
        "desc": "가장 넓은 항균 범위를 가진 베타락탐계 항생제입니다. ESBL 생성 균주를 포함한 대부분의 그람음성균, 그람양성균, 혐기성균에 강력한 살균력을 보입니다. 중환자실의 중증 감염이나 다제내성균 감염 치료의 핵심 약제입니다. Imipenem은 신장 보호를 위해 실라스틴과 병합 투여됩니다."
    },
    {
        "id": "aztreonam",
        "name": "Aztreonam",
        "type": "antibiotic",
        "group": "Beta Lactam",
        "subGroup": "Monobactam",
        "desc": "모노박탐 계열로, 오직 그람음성균에만 활성을 가집니다. 다른 베타락탐계 항생제와 구조적 차이가 있어, 페니실린이나 세팔로스포린 알레르기가 있는 환자에게 안전하게 사용할 수 있는 대안입니다. 녹농균에도 효과가 있으며, 메탈로-베타락탐분해효소(MBL) 생성균 치료 시 병합 요법으로 쓰이기도 합니다."
    },
    {
        "id": "vancomycin",
        "name": "Vancomycin",
        "type": "antibiotic",
        "group": "No Lactam",
        "subGroup": "Glycopeptides",
        "desc": "그람양성균 전용 항생제로, MRSA 감염 치료의 표준 약제입니다. 세포벽 합성의 마지막 단계를 억제하며, 내성 발현이 비교적 적습니다. 신독성과 이독성 위험이 있어 혈중 농도 모니터링(TDM)이 필수적입니다. 경구 투여 시 장에서 흡수되지 않아 C. difficile 장염 치료에만 경구로 사용합니다."
    },
    {
        "id": "daptomycin",
        "name": "Daptomycin",
        "type": "antibiotic",
        "group": "No Lactam",
        "subGroup": "Lipopeptides",
        "desc": "세균 세포막을 탈분극시켜 사멸시키는 새로운 기전의 살균제입니다. MRSA 및 VRE 감염 치료에 매우 효과적입니다. 폐의 계면활성제에 의해 불활성화되므로 폐렴 치료에는 절대 사용해서는 안 됩니다. 근육 효소(CPK) 수치 상승 부작용이 있을 수 있어 정기적인 검사가 필요합니다."
    },
    {
        "id": "fidaxomicin",
        "name": "Fidaxomicin",
        "type": "antibiotic",
        "group": "No Lactam",
        "subGroup": "Macrolides",
        "desc": "C. difficile 장염 치료에 특화된 좁은 범위의 항생제입니다. 장내 정상 세균총을 보존하면서 C. difficile만 선택적으로 사멸시켜 재발률을 낮춥니다. 전신 흡수가 거의 되지 않아 부작용이 적습니다. 반코마이신보다 고가이지만 재발 위험이 높은 환자에게 우선적으로 고려됩니다."
    },
    {
        "id": "colistin",
        "name": "Colistin",
        "type": "antibiotic",
        "group": "No Lactam",
        "subGroup": "Polymyxins",
        "desc": "세균 세포막을 파괴하는 폴리믹신 계열 항생제입니다. 심한 신독성 때문에 사용이 중단되었으나, 최근 카바페넴 내성균(CRE, CRAB)의 출현으로 다시 사용되고 있습니다. 다제내성 그람음성균 감염의 최후 수단으로 쓰입니다. 정확한 용량 조절과 신기능 모니터링이 매우 중요합니다."
    },
    {
        "id": "fosfomycin",
        "name": "Fosfomycin",
        "type": "antibiotic",
        "group": "No Lactam",
        "subGroup": "Fosfomycin",
        "desc": "세포벽 합성의 초기 단계를 억제하는 독특한 기전의 항생제입니다. 주로 단순 요로 감염의 단회 요법으로 사용되지만, 주사제는 다제내성균 병합 치료에도 쓰입니다. 다른 항생제와 교차 내성이 적다는 장점이 있습니다. 경구제는 방광 내 농도가 높게 유지되어 방광염에 효과적입니다."
    },
    {
        "id": "gentamycin",
        "name": "Aminoglycosides",
        "type": "antibiotic",
        "group": "Protein S30",
        "subGroup": "Aminoglycosides",
        "desc": "30S 리보솜에 결합하여 단백질 합성을 방해하는 강력한 살균제입니다. 그람음성균에 효과적이며, 그람양성균(장구균 등) 감염 시 베타락탐과 시너지 효과를 위해 병용합니다. 신독성과 이독성이 뚜렷하여 단기간 사용하거나 농도 모니터링이 필요합니다. 혐기성균에는 효과가 없습니다."
    },
    {
        "id": "doxycycline",
        "name": "Tetracyclines",
        "type": "antibiotic",
        "group": "Protein S30",
        "subGroup": "Tetracyclines",
        "desc": "비정형 병원체(클라미디아, 마이코플라스마, 리케차) 감염의 일차 선택제입니다. 정균 작용을 하며 여드름, 골반염, 라임병 등 다양한 질환에 쓰입니다. 칼슘과 결합하여 치아 변색을 일으킬 수 있어 8세 미만 소아와 임산부에게는 금기입니다. 광과민성 부작용이 나타날 수 있습니다."
    },
    {
        "id": "tigecycline",
        "name": "Tigecycline",
        "type": "antibiotic",
        "group": "Protein S30",
        "subGroup": "Glycylcyclines",
        "desc": "테트라사이클린의 내성을 극복하기 위해 개발된 약제입니다. MRSA, VRE, ESBL 생성균, 아시네토박터 등 광범위한 다제내성균에 효과적입니다. 혈중 농도가 낮아 혈류 감염에는 부적합하며 주로 복강 내 감염이나 피부 감염에 쓰입니다. 녹농균과 프로테우스에는 효과가 없습니다."
    },
    {
        "id": "azithromycin",
        "name": "Macrolides",
        "type": "antibiotic",
        "group": "Protein S50",
        "subGroup": "Macrolides",
        "desc": "50S 리보솜에 결합하여 단백질 합성을 억제합니다. 비정형 폐렴, 백일해, 비임균성 요도염 치료에 널리 쓰입니다. 조직 반감기가 매우 길어 투여 기간이 짧다는 장점이 있습니다. QT 간격 연장 등 심장 부작용이 있을 수 있어 주의가 필요합니다."
    },
    {
        "id": "clindamycin",
        "name": "Clindamycin",
        "type": "antibiotic",
        "group": "Protein S50",
        "subGroup": "Lincosamides",
        "desc": "혐기성균과 그람양성균에 활성을 가진 항생제입니다. 세균의 독소 생성을 억제하는 효과가 탁월하여 독성 쇼크 증후군이나 가스 괴저병 치료에 병용됩니다. 횡격막 상부의 혐기성 감염(흡인성 폐렴 등)에 효과적입니다. C. difficile 장염을 유발할 위험이 높은 대표적인 약제입니다."
    },
    {
        "id": "linezolid",
        "name": "Linezolid",
        "type": "antibiotic",
        "group": "Protein S50",
        "subGroup": "Oxazolidinones",
        "desc": "VRE 및 MRSA 감염 치료를 위한 강력한 그람양성균용 항생제입니다. 경구 흡수율이 100%여서 주사제에서 경구제로의 전환이 용이합니다. 장기 투여 시 골수 억제(특히 혈소판 감소)와 신경병증 부작용이 나타날 수 있습니다. 항우울제(SSRI)와 병용 시 세로토닌 증후군 위험이 있습니다."
    },
    {
        "id": "ciprofloxacin",
        "name": "Quinolones",
        "type": "antibiotic",
        "group": "DNA",
        "subGroup": "Fluoroquinolones",
        "desc": "DNA 복제를 방해하여 살균 작용을 하는 광범위 항생제입니다. 시프로플록사신은 그람음성균(특히 요로 감염)에, 레보플록사신은 호흡기 감염에 효과적입니다. 경구 흡수율이 매우 좋고 조직 침투력이 우수합니다. 건 파열, 혈당 조절 이상, 중추신경계 부작용 등의 경고 문구가 부착되어 있습니다."
    },
    {
        "id": "metronidazole",
        "name": "Metronidazole",
        "type": "antibiotic",
        "group": "DNA",
        "subGroup": "Others",
        "desc": "혐기성균과 원충 감염 치료의 핵심 약제입니다. 세균의 DNA 구조를 파괴하여 살균합니다. 복강 내 감염, 뇌농양, C. difficile 장염(경증), 트리코모나스 질염 등에 쓰입니다. 술과 함께 복용 시 심한 구토를 일으키는 디설피람 유사 반응이 있어 금주가 필수적입니다."
    },
    {
        "id": "rifampin",
        "name": "Rifampin",
        "type": "antibiotic",
        "group": "RNA",
        "subGroup": "Synthesis",
        "desc": "RNA 합성을 억제하는 결핵 치료의 핵심 약제입니다. 강력한 효소 유도 작용이 있어 다른 약물과의 상호작용이 매우 많습니다. 수막구균 보균자의 예방적 치료나 포도상구균 바이오필름 제거를 위한 병합 요법에도 쓰입니다. 소변, 눈물 등 분비물이 주황색으로 변하는 특징이 있습니다."
    },
    {
        "id": "tmp_smx",
        "name": "Sulfonamides & Trimethoprim",
        "type": "antibiotic",
        "group": "Folic Acid",
        "subGroup": "Synthesis",
        "desc": "엽산 합성을 이중으로 차단하여 살균 효과를 냅니다. 요로 감염, 전립선염, 지역사회 MRSA 감염에 쓰입니다. 특히 면역저하자에서 발생하는 주폐포자충 폐렴(PCP)의 예방과 치료에 필수적입니다. 설파제 알레르기가 있는 환자에게는 심각한 피부 부작용(SJS/TEN)을 일으킬 수 있습니다."
    }
];

const nodesData = [...diseaseNodes, ...bacteriaNodes, ...antibioticNodes];

const linksData = [
    {
        "source": "d_pneumonia",
        "target": "s_pneumoniae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "k_pneumoniae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "h_influenzae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "m_pneumoniae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "c_pneumoniae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "l_pneumophila",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "pseudomonas_a",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "s_aureus_mssa",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "s_aureus_mrsa",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "acinetobacter_b",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "enterobacter_c",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pneumonia",
        "target": "stenotrophomonas_m",
        "type": "disease-bacteria"
    },
    {
        "source": "d_meningitis",
        "target": "s_pneumoniae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_meningitis",
        "target": "n_meningitidis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_meningitis",
        "target": "s_agalactiae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_meningitis",
        "target": "l_monocytogenes",
        "type": "disease-bacteria"
    },
    {
        "source": "d_meningitis",
        "target": "h_influenzae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_endocarditis",
        "target": "viridans_strep",
        "type": "disease-bacteria"
    },
    {
        "source": "d_endocarditis",
        "target": "s_aureus_mssa",
        "type": "disease-bacteria"
    },
    {
        "source": "d_endocarditis",
        "target": "enterococcus",
        "type": "disease-bacteria"
    },
    {
        "source": "d_endocarditis",
        "target": "s_epidermidis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "e_coli",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "enterococcus",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "proteus",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "k_pneumoniae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "pseudomonas_a",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "acinetobacter_b",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "enterobacter_c",
        "type": "disease-bacteria"
    },
    {
        "source": "d_uti",
        "target": "stenotrophomonas_m",
        "type": "disease-bacteria"
    },
    {
        "source": "d_skin",
        "target": "s_aureus_mssa",
        "type": "disease-bacteria"
    },
    {
        "source": "d_skin",
        "target": "s_aureus_mrsa",
        "type": "disease-bacteria"
    },
    {
        "source": "d_skin",
        "target": "s_pyogenes",
        "type": "disease-bacteria"
    },
    {
        "source": "d_skin",
        "target": "c_perfringens",
        "type": "disease-bacteria"
    },
    {
        "source": "d_skin",
        "target": "b_anthracis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_std",
        "target": "c_trachomatis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_std",
        "target": "n_gonorrhoeae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_syphilis",
        "target": "t_pallidum",
        "type": "disease-bacteria"
    },
    {
        "source": "d_tb",
        "target": "m_tuberculosis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pud",
        "target": "h_pylori",
        "type": "disease-bacteria"
    },
    {
        "source": "d_cdiff",
        "target": "c_difficile",
        "type": "disease-bacteria"
    },
    {
        "source": "d_intraabd",
        "target": "b_fragilis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_intraabd",
        "target": "e_coli",
        "type": "disease-bacteria"
    },
    {
        "source": "d_intraabd",
        "target": "enterococcus",
        "type": "disease-bacteria"
    },
    {
        "source": "d_intraabd",
        "target": "acinetobacter_b",
        "type": "disease-bacteria"
    },
    {
        "source": "d_intraabd",
        "target": "enterobacter_c",
        "type": "disease-bacteria"
    },
    {
        "source": "d_zoonotic",
        "target": "brucella",
        "type": "disease-bacteria"
    },
    {
        "source": "d_zoonotic",
        "target": "y_pestis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_zoonotic",
        "target": "b_burgdorferi",
        "type": "disease-bacteria"
    },
    {
        "source": "d_zoonotic",
        "target": "r_rickettsii",
        "type": "disease-bacteria"
    },
    {
        "source": "d_zoonotic",
        "target": "c_burnetii",
        "type": "disease-bacteria"
    },
    {
        "source": "d_zoonotic",
        "target": "leptospira",
        "type": "disease-bacteria"
    },
    {
        "source": "d_food",
        "target": "salmonella",
        "type": "disease-bacteria"
    },
    {
        "source": "d_food",
        "target": "shigella",
        "type": "disease-bacteria"
    },
    {
        "source": "d_food",
        "target": "c_jejuni",
        "type": "disease-bacteria"
    },
    {
        "source": "d_food",
        "target": "v_cholerae",
        "type": "disease-bacteria"
    },
    {
        "source": "d_food",
        "target": "b_cereus",
        "type": "disease-bacteria"
    },
    {
        "source": "d_food",
        "target": "l_monocytogenes",
        "type": "disease-bacteria"
    },
    {
        "source": "d_tetanus",
        "target": "c_tetani",
        "type": "disease-bacteria"
    },
    {
        "source": "d_botulism",
        "target": "c_botulinum",
        "type": "disease-bacteria"
    },
    {
        "source": "d_pertussis",
        "target": "b_pertussis",
        "type": "disease-bacteria"
    },
    {
        "source": "d_osteomyelitis",
        "target": "s_aureus_mssa",
        "type": "disease-bacteria"
    },
    {
        "source": "d_osteomyelitis",
        "target": "s_aureus_mrsa",
        "type": "disease-bacteria"
    },
    {
        "source": "s_pyogenes",
        "target": "penicillin_g",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "t_pallidum",
        "target": "penicillin_g",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "actinomyces",
        "target": "penicillin_g",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_agalactiae",
        "target": "penicillin_g",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "c_diphtheriae",
        "target": "penicillin_g",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "c_perfringens",
        "target": "penicillin_g",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "leptospira",
        "target": "penicillin_g",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mssa",
        "target": "nafcillin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mssa",
        "target": "cefazolin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_pneumoniae",
        "target": "amoxicillin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "enterococcus",
        "target": "amoxicillin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "l_monocytogenes",
        "target": "amoxicillin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "h_influenzae",
        "target": "amoxicillin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "proteus",
        "target": "amoxicillin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "piperacillin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "m_catarrhalis",
        "target": "augmentin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "h_influenzae",
        "target": "augmentin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "tazocin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "b_fragilis",
        "target": "tazocin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "e_coli",
        "target": "tazocin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "k_pneumoniae",
        "target": "tazocin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "e_coli",
        "target": "cefazolin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "proteus",
        "target": "cefazolin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "h_influenzae",
        "target": "cefuroxime",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "n_gonorrhoeae",
        "target": "ceftriaxone",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "n_meningitidis",
        "target": "ceftriaxone",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_pneumoniae",
        "target": "ceftriaxone",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "b_burgdorferi",
        "target": "ceftriaxone",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "viridans_strep",
        "target": "ceftriaxone",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "ceftazidime",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "k_pneumoniae",
        "target": "ceftazidime_avibactam",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "ceftazidime_avibactam",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "ceftolozane_tazobactam",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "cefepime",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mrsa",
        "target": "ceftaroline",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "acinetobacter_b",
        "target": "cefiderocol",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "k_pneumoniae",
        "target": "meropenem",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "meropenem",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "b_fragilis",
        "target": "meropenem",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "aztreonam",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mrsa",
        "target": "vancomycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_epidermidis",
        "target": "vancomycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "c_difficile",
        "target": "vancomycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mrsa",
        "target": "daptomycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "enterococcus",
        "target": "daptomycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "c_difficile",
        "target": "fidaxomicin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "colistin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "acinetobacter_b",
        "target": "colistin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "e_coli",
        "target": "fosfomycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "gentamycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "y_pestis",
        "target": "gentamycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "m_pneumoniae",
        "target": "doxycycline",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "c_trachomatis",
        "target": "doxycycline",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "r_rickettsii",
        "target": "doxycycline",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "acinetobacter_b",
        "target": "tigecycline",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mrsa",
        "target": "tigecycline",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "azithromycin",
        "target": "m_pneumoniae",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "azithromycin",
        "target": "b_pertussis",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "l_pneumophila",
        "target": "azithromycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_pyogenes",
        "target": "clindamycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "fusobacterium",
        "target": "clindamycin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mrsa",
        "target": "linezolid",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "enterococcus",
        "target": "linezolid",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "e_coli",
        "target": "ciprofloxacin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "pseudomonas_a",
        "target": "ciprofloxacin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "b_fragilis",
        "target": "metronidazole",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "c_difficile",
        "target": "metronidazole",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "c_tetani",
        "target": "metronidazole",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "m_tuberculosis",
        "target": "rifampin",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "stenotrophomonas_m",
        "target": "tmp_smx",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "nocardia",
        "target": "tmp_smx",
        "type": "bacteria-antibiotic"
    },
    {
        "source": "s_aureus_mrsa",
        "target": "tmp_smx",
        "type": "bacteria-antibiotic"
    }
];
