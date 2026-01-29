import db from "../Db/db.js";

const table = "userss";

class UserModel {

    static async createUserModel({ names, email, password }) {
        const sql = `INSERT INTO ${table} (names, email, password) VALUES (?, ?, ?)`;

        const [result] = await db.execute(sql, [names, email, password]);
        return result.insertId;
    }

}

export default UserModel;
