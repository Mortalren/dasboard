import avatar1 from '../assets/cat.jpeg'
import avatar2 from '../assets/hinata.jpeg'
import avatar3 from '../assets/images.jpeg'
import avatar4 from '../assets/girl.jpeg'

const localAvatars = [avatar1, avatar2, avatar3, avatar4]

export const formatAge = (age) => {
    const lastDigit = age % 10
    const lastTwoDigits = age % 100
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${age} лет`;
    if (lastDigit === 1) return `${age} год`
    if (lastDigit >= 2 && lastDigit <= 4) return `${age} года`
    return `${age} лет`
}

export const mapUser = (raw, index) => {
    const { street, city, state, country, postcode } = raw.location
    return {
    id: raw.login.uuid,
    name: `${raw.name.first} ${raw.name.last}`,
    gender: raw.gender === 'female' ? 'Женский' : 'Мужской',
    genderShort: raw.gender === 'female' ? 'Женщина' : 'Мужчина',
    age: raw.dob.age,
    email: raw.email,
    phone: raw.phone,
    cell: raw.cell,
    country,
    city,
    address: `${street.number} ${street.name.trim()}, ${city}, ${state}, ${postcode}, ${country}`,
    regDate: new Date(raw.registered.date).toLocaleDateString('ru-RU'),
    avatar: localAvatars[index % localAvatars.length],
    }
}

