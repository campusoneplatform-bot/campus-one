package com.campusone.platform.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "institution_imports")
public class InstitutionImport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "source_name", nullable = false, length = 100)
    private String sourceName;

    @Column(name = "source_reference", length = 255)
    private String sourceReference;

    @Column(name = "file_name", length = 255)
    private String fileName;

    @Column(name = "started_at", nullable = false)
    private LocalDateTime startedAt;

    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @Column(name = "total_rows", nullable = false)
    private int totalRows = 0;

    @Column(name = "inserted_rows", nullable = false)
    private int insertedRows = 0;

    @Column(name = "updated_rows", nullable = false)
    private int updatedRows = 0;

    @Column(name = "skipped_rows", nullable = false)
    private int skippedRows = 0;

    @Column(name = "failed_rows", nullable = false)
    private int failedRows = 0;

    @Column(nullable = false, length = 30)
    private String status = "STARTED";

    @Column(name = "error_message", columnDefinition = "TEXT")
    private String errorMessage;

    public InstitutionImport() {
    }

    public Long getId() {
        return id;
    }

    public String getSourceName() {
        return sourceName;
    }

    public String getSourceReference() {
        return sourceReference;
    }

    public String getFileName() {
        return fileName;
    }

    public LocalDateTime getStartedAt() {
        return startedAt;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public int getTotalRows() {
        return totalRows;
    }

    public int getInsertedRows() {
        return insertedRows;
    }

    public int getUpdatedRows() {
        return updatedRows;
    }

    public int getSkippedRows() {
        return skippedRows;
    }

    public int getFailedRows() {
        return failedRows;
    }

    public String getStatus() {
        return status;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setSourceName(String sourceName) {
        this.sourceName = sourceName;
    }

    public void setSourceReference(String sourceReference) {
        this.sourceReference = sourceReference;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public void setStartedAt(LocalDateTime startedAt) {
        this.startedAt = startedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }

    public void setTotalRows(int totalRows) {
        this.totalRows = totalRows;
    }

    public void setInsertedRows(int insertedRows) {
        this.insertedRows = insertedRows;
    }

    public void setUpdatedRows(int updatedRows) {
        this.updatedRows = updatedRows;
    }

    public void setSkippedRows(int skippedRows) {
        this.skippedRows = skippedRows;
    }

    public void setFailedRows(int failedRows) {
        this.failedRows = failedRows;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }
}
