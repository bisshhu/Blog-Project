import conf from '../conf/conf.js';

import { Client, Account, ID,Databases,Storage,Query } from "appwrite";

export class Service{
    client=new Client();
    databases;
    bucket;

    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId)
        this.databases=new Databases(this.client);
        this.bucket=new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
        return await this.databases.createDocument({
            databaseId: conf.appwriteDatabaseId,
            collectionId: conf.appwriteCollectionId,
            documentId: slug,   // using slug as document ID
            data: {
                title: title,
                content: content,
                featuredImage: featuredImage,
                status: status,
                userId: userId
            },
        });
        } catch (error) {
            throw error;
        }
    }
    async updatePost(slug,{title,  content, featuredImage, status}){
        try {
            return await this.databases.updateDocument({
            databaseId: conf.appwriteDatabaseId,
            collectionId: conf.appwriteCollectionId,
            documentId: slug,
            data: {
                title: title,
                content: content,
                featuredImage: featuredImage,
                status: status
            }
        });
        } catch (error) {
            throw error;
        }
    }
    async deletePost(slug){
     try {
        await this.databases.deleteDocument({
    databaseId: conf.appwriteDatabaseId,
    collectionId: conf.appwriteCollectionId,
    documentId: slug,
    });
    return true;
     } catch (error) {
        throw error ;
        return false;
     }
    }

    async getPost(slug){
        try {
            return  await this.databases.getDocument({
    databaseId: conf.appwriteDatabaseId,
    collectionId: conf.appwriteCollectionId,
    documentId: slug,
        });
        } catch (error) {
            throw error;
            return false;
        }
    }
   async getPosts(queries=[Query.equal("status","active")]){
        try {
          return await this.databases.listDocuments({
            databaseId:conf.appwriteDatabaseId,
            collectionId:conf.appwriteCollectionId,
            queries,


          })  
        } catch (error) {
            throw error;
        }
   } 

   //file upload service

   async uploadFile(file){
    try {
        return await this.bucket.createFile({
            bucketId:conf.appwriteBucketId,
            fileId: ID.unique(),   // ✅ must use fileId key
            file: file
        })
    } catch (error) {
        throw error;
        return false;
    }
   }
   async deleteFile(fileId){
    try {
        return await this.bucket.deleteFile({
            bucketId:conf.appwriteBucketId,
            fileId,
        })
    } catch (error) {
        throw error;
    }
   }
   getFilePreview(fileId){
    return this.bucket.getFileView(
        conf.appwriteBucketId,
        fileId,
    )
   }
}

const service=new Service();

export default service;