// Questions Database
let questionsDatabase = {
    countries: [
        {
            id: "country_001",
            question: "ما هي عاصمة فرنسا؟",
            options: ["باريس", "لندن", "برلين", "مدريد"],
            correct: 0,
            icon: "🌍"
        },
        {
            id: "country_002",
            question: "ما هي أكبر دولة في العالم من حيث المساحة؟",
            options: ["كندا", "الصين", "روسيا", "الولايات المتحدة"],
            correct: 2,
            icon: "🌍"
        },
        {
            id: "country_003",
            question: "كم عدد دول العالم؟",
            options: ["195", "200", "185", "210"],
            correct: 0,
            icon: "🌍"
        },
        {
            id: "country_004",
            question: "ما هي عاصمة اليابان؟",
            options: ["سيول", "بكين", "طوكيو", "بانكوك"],
            correct: 2,
            icon: "🌍"
        },
        {
            id: "country_005",
            question: "ما هي عاصمة مصر؟",
            options: ["الإسكندرية", "القاهرة", "الأقصر", "أسوان"],
            correct: 1,
            icon: "🌍"
        }
    ],
    football: [
        {
            id: "football_001",
            question: "من فاز بكأس العالم 2022؟",
            options: ["الأرجنتين", "فرنسا", "البرازيل", "ألمانيا"],
            correct: 0,
            icon: "⚽"
        },
        {
            id: "football_002",
            question: "كم عدد لاعبي كرة القدم في كل فريق؟",
            options: ["9", "10", "11", "12"],
            correct: 2,
            icon: "⚽"
        },
        {
            id: "football_003",
            question: "أين تقع كأس العالم 2026؟",
            options: ["أوروبا", "أمريكا الشمالية", "آسيا", "أمريكا الجنوبية"],
            correct: 1,
            icon: "⚽"
        },
        {
            id: "football_004",
            question: "من هو أفضل هداف في تاريخ كأس العالم؟",
            options: ["ميسي", "رونالدو", "مارادونا", "كلوزه"],
            correct: 3,
            icon: "⚽"
        },
        {
            id: "football_005",
            question: "كم عدد مرات فاز البرازيل بكأس العالم؟",
            options: ["4", "5", "6", "7"],
            correct: 1,
            icon: "⚽"
        }
    ],
    puzzles: [
        {
            id: "puzzle_001",
            question: "ما هو الشيء الذي يكسر ولا يلمس؟",
            options: ["الصمت", "الزجاج", "الوعد", "القلب"],
            correct: 0,
            icon: "❓"
        },
        {
            id: "puzzle_002",
            question: "ما هو الشيء الذي كلما أخذت منه كبر؟",
            options: ["الحفرة", "العلم", "العمر", "المال"],
            correct: 0,
            icon: "❓"
        },
        {
            id: "puzzle_003",
            question: "ما هو الشيء الذي له وجه但没有 عيون؟",
            options: ["الساعة", "المرآة", "الكتاب", "العملة"],
            correct: 0,
            icon: "❓"
        },
        {
            id: "puzzle_004",
            question: "ما هو الشيء الذي يمشي ولا لديه أقدام؟",
            options: ["الوقت", "الساعة", "الظل", "الغيوم"],
            correct: 2,
            icon: "❓"
        },
        {
            id: "puzzle_005",
            question: "ما هو الشيء الذي له أسنان بدون فم؟",
            options: ["المشط", "المنشار", "المفتاح", "السكين"],
            correct: 0,
            icon: "❓"
        }
    ],
    speed: [
        {
            id: "speed_001",
            question: "2+2×2؟",
            options: ["6", "8", "4", "10"],
            correct: 0,
            icon: "🕒"
        },
        {
            id: "speed_002",
            question: "كم عدد أيام السنة؟",
            options: ["364", "365", "366", "360"],
            correct: 1,
            icon: "🕒"
        },
        {
            id: "speed_003",
            question: "ما هي عاصمة السعودية؟",
            options: ["جدة", "الرياض", "مكة", "المدينة"],
            correct: 1,
            icon: "🕒"
        },
        {
            id: "speed_004",
            question: "كم عدد الكواكب في المجموعة الشمسية؟",
            options: ["7", "8", "9", "10"],
            correct: 1,
            icon: "🕒"
        },
        {
            id: "speed_005",
            question: "ما هو لون الدم؟",
            options: ["أحمر", "أزرق", "أخضر", "أصفر"],
            correct: 0,
            icon: "🕒"
        }
    ]
};

// Default Questions Function for Reset
function getDefaultQuestions() {
    return {
        countries: [
            {
                id: "country_001",
                question: "ما هي عاصمة فرنسا؟",
                options: ["باريس", "لندن", "برلين", "مدريد"],
                correct: 0,
                icon: "🌍"
            },
            {
                id: "country_002",
                question: "ما هي أكبر دولة في العالم من حيث المساحة؟",
                options: ["كندا", "الصين", "روسيا", "الولايات المتحدة"],
                correct: 2,
                icon: "🌍"
            },
            {
                id: "country_003",
                question: "كم عدد دول العالم؟",
                options: ["195", "200", "185", "210"],
                correct: 0,
                icon: "🌍"
            },
            {
                id: "country_004",
                question: "ما هي عاصمة اليابان؟",
                options: ["سيول", "بكين", "طوكيو", "بانكوك"],
                correct: 2,
                icon: "🌍"
            },
            {
                id: "country_005",
                question: "ما هي عاصمة مصر؟",
                options: ["الإسكندرية", "القاهرة", "الأقصر", "أسوان"],
                correct: 1,
                icon: "🌍"
            }
        ],
        football: [
            {
                id: "football_001",
                question: "من فاز بكأس العالم 2022؟",
                options: ["الأرجنتين", "فرنسا", "البرازيل", "ألمانيا"],
                correct: 0,
                icon: "⚽"
            },
            {
                id: "football_002",
                question: "كم عدد لاعبي كرة القدم في كل فريق؟",
                options: ["9", "10", "11", "12"],
                correct: 2,
                icon: "⚽"
            },
            {
                id: "football_003",
                question: "أين تقع كأس العالم 2026؟",
                options: ["أوروبا", "أمريكا الشمالية", "آسيا", "أمريكا الجنوبية"],
                correct: 1,
                icon: "⚽"
            },
            {
                id: "football_004",
                question: "من هو أفضل هداف في تاريخ كأس العالم؟",
                options: ["ميسي", "رونالدو", "مارادونا", "كلوزه"],
                correct: 3,
                icon: "⚽"
            },
            {
                id: "football_005",
                question: "كم عدد مرات فاز البرازيل بكأس العالم؟",
                options: ["4", "5", "6", "7"],
                correct: 1,
                icon: "⚽"
            }
        ],
        puzzles: [
            {
                id: "puzzle_001",
                question: "ما هو الشيء الذي يكسر ولا يلمس؟",
                options: ["الصمت", "الزجاج", "الوعد", "القلب"],
                correct: 0,
                icon: "❓"
            },
            {
                id: "puzzle_002",
                question: "ما هو الشيء الذي كلما أخذت منه كبر؟",
                options: ["الحفرة", "العلم", "العمر", "المال"],
                correct: 0,
                icon: "❓"
            },
            {
                id: "puzzle_003",
                question: "ما هو الشيء الذي له وجه但没有 عيون؟",
                options: ["الساعة", "المرآة", "الكتاب", "العملة"],
                correct: 0,
                icon: "❓"
            },
            {
                id: "puzzle_004",
                question: "ما هو الشيء الذي يمشي ولا لديه أقدام؟",
                options: ["الوقت", "الساعة", "الظل", "الغيوم"],
                correct: 2,
                icon: "❓"
            },
            {
                id: "puzzle_005",
                question: "ما هو الشيء الذي له أسنان بدون فم؟",
                options: ["المشط", "المنشار", "المفتاح", "السكين"],
                correct: 0,
                icon: "❓"
            }
        ],
        speed: [
            {
                id: "speed_001",
                question: "2+2×2؟",
                options: ["6", "8", "4", "10"],
                correct: 0,
                icon: "🕒"
            },
            {
                id: "speed_002",
                question: "كم عدد أيام السنة؟",
                options: ["364", "365", "366", "360"],
                correct: 1,
                icon: "🕒"
            },
            {
                id: "speed_003",
                question: "ما هي عاصمة السعودية؟",
                options: ["جدة", "الرياض", "مكة", "المدينة"],
                correct: 1,
                icon: "🕒"
            },
            {
                id: "speed_004",
                question: "كم عدد الكواكب في المجموعة الشمسية؟",
                options: ["7", "8", "9", "10"],
                correct: 1,
                icon: "🕒"
            },
            {
                id: "speed_005",
                question: "ما هو لون الدم؟",
                options: ["أحمر", "أزرق", "أخضر", "أصفر"],
                correct: 0,
                icon: "🕒"
            }
        ]
    };
}