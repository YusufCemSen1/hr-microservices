package com.hr.leave.dto;

import com.hr.leave.model.LeaveStatus;
import com.hr.leave.model.LeaveType;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class LeaveDto {

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class CreateRequest {
        @NotNull private Long employeeId;
        @NotNull private LeaveType leaveType;
        @NotNull private LocalDate startDate;
        @NotNull private LocalDate endDate;
        private String reason;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ApprovalRequest {
        @NotNull private LeaveStatus status;
        private String rejectionReason;
        @NotNull private Long approvedBy;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class Response {
        private Long id;
        private Long employeeId;
        private LeaveType leaveType;
        private LocalDate startDate;
        private LocalDate endDate;
        private long totalDays;
        private String reason;
        private LeaveStatus status;
        private Long approvedBy;
        private String rejectionReason;
        private LocalDateTime createdAt;
    }
}
