import Team from '../team';

describe('Класс Team', () => {
    let team;
    let character1;
    let character2;
    let character3;

    beforeEach(() => {
        team = new Team();
        character1 = { name: 'Лучник', type: 'Bowman' };
        character2 = { name: 'Мечник', type: 'Swordsman' };
        character3 = { name: 'Маг', type: 'Wizard' };
    });

    test('добавление одного персонажа', () => {
        team.add(character1);
        expect(team.members.has(character1)).toBe(true);
        expect(team.members.size).toBe(1);
    });

    test('ошибка при добавлении дубликата', () => {
        team.add(character1);
        expect(() => team.add(character1)).toThrow('Этот персонаж уже в команде');
    });

    test('addAll добавляет нескольких персонажей без дубликатов', () => {
        team.addAll(character1, character2, character1, character3);
        expect(team.members.size).toBe(3);
        expect(team.members.has(character1)).toBe(true);
        expect(team.members.has(character2)).toBe(true);
    });

    test('addAll без аргументов не меняет команду', () => {
        team.addAll();
        expect(team.members.size).toBe(0);
    });

    test('toArray возвращает массив персонажей', () => {
        team.addAll(character1, character2);
        const arr = team.toArray();
        expect(arr).toEqual([character1, character2]);
        expect(Array.isArray(arr)).toBe(true);
    });
});