package com.style.nirmansahayak.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.*;

import java.io.IOException;

@Service
public class S3Service {

    @Value("${aws.accessKeyId}")
    private String accessKey;

    @Value("${aws.secretKey}")
    private String secretKey;

    @Value("${aws.region}")
    private String region;

    @Value("${aws.bucketName}")
    private String bucketName;

    public String uploadFile(MultipartFile file) {
        try {
            AwsBasicCredentials credentials = AwsBasicCredentials.create(accessKey, secretKey);

            S3Client s3Client = S3Client.builder()
                    .region(Region.of(region))
                    .credentialsProvider(StaticCredentialsProvider.create(credentials))
                    .build();

            String key = "profileimage/" + file.getOriginalFilename();

            // Use RequestBody.fromBytes to handle file upload
            s3Client.putObject(
                    PutObjectRequest.builder()
                            .bucket(bucketName)
                            .key(key)
                           // .acl("public-read") // Set the object to public
                            .build(),
                    RequestBody.fromBytes(file.getBytes()) // Convert file content to bytes
            );

            return "https://" + bucketName + ".s3." + region + ".amazonaws.com/" + key;
        } catch (S3Exception s3Exception) {
            // Log the specific error from AWS S3
            System.err.println("S3 Error: " + s3Exception.awsErrorDetails().errorMessage());
            return "Error uploading file to S3: " + s3Exception.awsErrorDetails().errorMessage();
        } catch (IOException ioException) {
            // Handle file read/write errors
            System.err.println("IOException: " + ioException.getMessage());
            return "Error reading the file: " + ioException.getMessage();
        } catch (Exception e) {
            // Handle any other unexpected errors
            System.err.println("Unexpected Error: " + e.getMessage());
            return "Unexpected error occurred: " + e.getMessage();
        }
    }
}
