function ProfilePage({ userId }) {
    const [comment, setComment] = useState('')

    return <input value={comment} onChange={(e) => setComment(e.target.value)} />
}