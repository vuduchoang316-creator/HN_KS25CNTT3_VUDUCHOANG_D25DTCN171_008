const pokemon = [
    { id: "P001", name: "Pikachu", type: "Electric", level: 60, hp: 65 },
    { id: "P002", name: "Sakura", type: "Fire", level: 70, hp: 75 },
    { id: "P003", name: "Charmander", type: "Water", level: 80, hp: 95 },
    { id: "P004", name: "Demon", type: "Electric", level: 50, hp: 35 }
];


let choice;
const displayeTeam = () => {
    console.log("Danh sách đội hình");
    pokemon.forEach((p) => {
        console.log(p);
    });
}
const addNewPokemon = () => {
    let newId;
    let index;
    do {
        newId = prompt("Nhập id :").trim().toLowerCase();
        index = pokemon.findIndex((p) => {
            return p.id.toLowerCase() == newId;
        });
        if (!newId || newId.trim() == "") {
            console.log("Chưa nhập id");
            continue;
        }
        if (index !== -1) {
            console.log("Id đã tồn tại , vui lòng chọn id khác");
        }
    } while (!newId || newId.trim() == "" || index !== -1);

    let newName;
    let index1;
    do {
        newName = prompt("Nhập tên của pokemon:").trim().toLowerCase();
        index1 = pokemon.findIndex((p) => {
            return p.name.toLowerCase() === newName;
        });
        if (!newName || newName.trim() === "") {
            console.log("Chưa nhập tên pokemon!");
            continue;
        }
        if (index1 !== -1) {
            console.log("Tên pokemon đã tồn tại trong đội , vui lòng nhập lại");
        }
    } while (!newName || newName.trim() === "" || index1 !== -1);

    let newLevel;
    do {
        newLevel = +prompt("Nhâo level của pokemon (1-100):").trim();
        if (!Number.isInteger(newLevel) || newLevel < 1 || newLevel > 100) {
            console.log("Lỗi! Cấp độ phải là số nguyên từ 1 đến 100");

        }
    } while (!Number.isInteger(newLevel) || newLevel < 1 || newLevel > 100);

    let newHp;
    do {
        newHp = +prompt("Nhập Hp của pokemon");
        if (!newHp || newHp <= 0) {
            console.log("Lỗi! Hp phải > 0");

        }
    } while (!newHp || newHp <= 0);

    let newType;
    let index2;
    let arrType = ['Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'];
    do {
        newType = prompt("Nhập hệ của pokemon:('Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal')").trim().toLowerCase();
        index2 = arrType.findIndex((t) => {
            t.toLowerCase() === newType;
        });
        if (index2 === -1) {
            console.log("Hệ không hợp lệ. Phải là một trong các giá trị: 'Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'.");
        }
        if (!newType || newType.trim() === "") {
            console.log('Vui lòng nhập hệ cho pokemon');
        }
    } while (index2 === -1 || !newType || newType.trim() === "");
    let arr = {
        id: newId,
        name: newName,
        type: newType,
        level: newLevel,
        hp: newHp
    }
    pokemon.push(arr);
    console.log(`Đã thêm Pokemon ${newName} thành công`);

}
const deletePokemon = () => {
    let inputName = prompt("Nhập tên pokemon cần xóa ").trim().toLowerCase();
    let index = pokemon.findIndex((p) => {
        return p.name.toLowerCase() == inputName;
    });
    if (index === -1) {
        console.log(`Pokemon ${inputName} không có trong đội`);
        return;
    } else {
        let confirm = prompt("Chọn yes để xác thực xóa , no để hủy xóa").trim().toLowerCase();
        if (confirm == "yes") {
            pokemon.splice(index, 1);
            console.log(`Đã xóa thành công pokemon ${inputName}`);
        } else {
            console.log("Đã hủy thao tác xóa");

            return;
        }
    }

};

const displayTeamView = () => {
    const result = pokemon.map((p) => {
        return `id:${p.id} | name: ${p.name} | type: ${p.type} | level: ${p.level} hp: ${p.hp}`;

    });
    console.log('Đội hình pokemon');
    console.log(`${result.join("\n")}`);

}
const updateInfoPokemon = () => {
    let inputName = prompt("Nhập tên pokemon cần xóa ").trim().toLowerCase();
    let index = pokemon.findIndex((p) => {
        return p.name.toLowerCase() == inputName;
    });
    if (index === -1) {
        console.log(`Pokemon ${inputName} không có trong đội`);
        return;
    } else {
        let newLevel;
        do {
            newLevel = +prompt("Nhập level của pokemon (1-100):").trim();
            if (!Number.isInteger(newLevel) || newLevel < 1 || newLevel > 100) {
                console.log("Lỗi! Cấp độ phải là số nguyên từ 1 đến 100");

            }
        } while (!Number.isInteger(newLevel) || newLevel < 1 || newLevel > 100);

        let inputHp;
        do {
            inputHp = +prompt("Nhập Hp của pokemon");
            if (!inputHp || inputHp <= 0) {
                console.log("Lỗi! Hp phải > 0");
            }
        } while (!inputHp || inputHp <= 0);

        pokemon[index].level = newLevel;
        pokemon[index].hp = inputHp;
        console.log(`Đã cập nhật pokemon ${inputName} thành công`);
    }
};
const findPokemonByNameOrType = () => {
    let choice;
    do {
        choice = +prompt("Lựa chọn kiểu tìm kiếm 1:Theo tên , 2:Theo hệ , 3:Xóa");
        switch (choice) {
            case 1:
                let findName = prompt("Nhập tên").trim().toLowerCase();
                const result = pokemon.filter((p) => {
                    return p.name.toLowerCase() == findName;
                });
                const pokemonFind = result.map((p) => {
                    return `Tìm thấy Pokemon ${p.name} , Hệ : ${p.type} , Cấp : ${p.level} , HP : ${p.hp}`
                })
                if (result) {
                    console.log(pokemonFind);
                } else {
                    console.log(`Khôg tìm thấy pokemon ${findName}`);
                }

                break;
            case 2:
                let findType = prompt("Nhập hệ").trim().toLowerCase();
                const resultFindType = pokemon.filter((p) => {
                    return p.type.toLowerCase() == findType;
                });
                const findByTpye = resultFindType.map((p) => {
                    return `Tìm thấy Pokemon ${p.name} , Hệ : ${p.type} , Cấp : ${p.level} , HP : ${p.hp}`
                })
                if (resultFindType) {
                    console.log(findByTpye);
                } else {
                    console.log("Không có pokemon nào thuộc hệ " + findType);

                }
                break;
            case 3:

                break;

            default:
                console.log("Chọn từ (1-3)");
                break;
        }
    } while (choice !== 3);
}
const filterByType = () => {
    let inputType;
    let index;
    let arrType = ['Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'];
    do {
        inputType = prompt("Nhập hệ cần lọc:").trim().toLowerCase();
        const index = arrType.findIndex((t) => {
            return inputType == t.toLowerCase();
        });
        if (index === -1) {
            console.log("Hệ không hợp lệ. Phải là một trong các giá trị: 'Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'.");
        }
        const newArr = pokemon.filter((p) => {
            return p.type.toLowerCase() == inputType;
        });
        console.log(newArr);
    } while (index === -1);
}
const totalStrong = () => {
    const totalLevel = pokemon.reduce((acc, cur) => {
        return acc + cur.level
    }, 0);
    const totalHp = pokemon.reduce((acc, cur) => {
        return acc + cur.hp;
    }, 0);
    console.log(`
        Tổng level : ${totalLevel}
        Tổng HP : ${totalHp}
        `);

};
const sortPokemon = () => {
    let choice;


    do {
        choice = +prompt("chọn kiểu sắp xếp 1 tăng , 2 giảm ,3 thoát: ");
        switch (choice) {
            case 1:
                const acs = pokemon.toSorted((a, b) => {
                    return a.level - b.level;
                });
                console.log("Level tăng dần:");
                
                console.log(acs);
                

                break;
            case 2:
                const decs = pokemon.toSorted((a, b) => {
                    return b.level - a.level
                })
                console.log("Level giảm dần:");
                
                console.log(decs);
                

                break;
            case 3:

                break;

            default:
                break;
        }

    } while (choice !== 3);

}

do {
    choice = +prompt(`
        --- Menu ---
        1.Khởi tạo đội hình 
        2.Thêm Pokémon
        3.Xóa Pokémon
        4.Hiển thị danh sách đội hình 
        5.Hiển thị danh sách đội hình 
        6.Tìm Pokémon 
        7.Lọc Pokémon theo hệ
        8.Tính tổng sức mạnh đội hình
        9.Sắp xếp đội hình theo cấp độ
        10.Kiểm tra độ cân bằng đội hình theo hệ (Type Coverage Check)
        0.Thoát
        `)
    switch (choice) {
        case 1:
            displayeTeam();
            break;
        case 2:
            addNewPokemon();
            break;
        case 3:
            deletePokemon();
            break;
        case 4:
            displayTeamView();
            break;
        case 5:
            updateInfoPokemon();
            break;
        case 6:
            findPokemonByNameOrType();
            break;
        case 7:
            filterByType();
            break;
        case 8:
            totalStrong();
            break;
        case 9:
            sortPokemon();
            break;
        case 10:

            break;
        case 0:
            alert("Cảm ơn vì đã dùng chương trình");
            break;

        default:
            alert("Vui lòng nhập từ (0-10)");
            break;
    }
} while (choice !== 0);