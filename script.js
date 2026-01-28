let playerlds = ["P001", "P002", "P003", "P004", "P005"];
let playerName = ["Nguyễn Văn A", "Trần Thị Thanh Thủy", 
                "Đỗ Xuân Tân", "Pikachu", "Ronaldo", "Messi"];
let playerJerseyNumber = [10, 7 ,8, 9, 11];
printTeamRoster();

let updatePlayerId = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):");

if (playerIds.includes(updatePlayerId)) {
    let newName = prompt("Nhập tên mới cho cầu thủ:");
    let newJerseyNumber;

    do {
        newJerseyNumber = Number(prompt("Nhập số áo mới (1–99):"));
    } while (newJerseyNumber < 1 || newJerseyNumber > 99);

    let result = updatePlayerNameAndJersey(
        updatePlayerId,
        newName,
        newJerseyNumber
    );

    if (result) {
        alert(" Cập nhật thành công!");
        printTeamRoster();
    }
} else {
    alert(" Không tìm thấy cầu thủ với mã này!");
}


