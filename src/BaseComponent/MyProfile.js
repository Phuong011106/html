export default function MyProfile({ textInfo, avatarInfo }) {
    console.log({ textInfo, avatarInfo });
    return (
        <div>
            <h1>Hello, My Profile!</h1>
            <img
                alt={avatarInfo.alt}
                width={200}
                height={200}
                src={avatarInfo.src}
            />
        </div>
    );
}

export function MySubject() {
    const subjects = [
        "ReactJS", 
        "NodeJS", 
    ]

    const subjectV2 = [
        {
            id: 1,
            name: "ReactJS",
            combo: "JS"
        },
        {
            id: 2,
            name: "NodeJS",
            combo: "JS"
        },
        {
            id: 3,
            name: "Java",
            combo: "OOP"
        }
    ]

    const jsSubjects = subjectV2.filter( js => js.combo === "JS")

    return (
        <>
            <h2>My Subjects</h2>
            <ul>
                {jsSubjects.map((s) => <li key={s.id}>{s.name}</li>)}
            </ul>
        </>
    );
}