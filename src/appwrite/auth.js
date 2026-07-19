import conf from '../conf/conf.js';
import { Client, Account, ID } from "appwrite";

export class Authservice {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );

            if (userAccount) {
                // ✅ SAME LOGIC: login after signup
                return await this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            throw error; // ✅ fixed
        }
    }

    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(
                email,
                password
            ); // ✅ fixed syntax
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            return null; // ✅ safer
        }
    }

    async logout() {
        try {
            return await this.account.deleteSession("current"); // ✅ fixed
        } catch (error) {
            throw error;
        }
    }
}

const authservice = new Authservice();
export default authservice;