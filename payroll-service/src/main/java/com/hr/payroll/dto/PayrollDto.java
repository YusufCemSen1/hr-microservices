package com.hr.payroll.dto;

import com.hr.payroll.model.PayrollStatus;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class PayrollDto {

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class CreateRequest {
        @NotNull private Long employeeId;
        @NotNull @Min(2000) @Max(2100) private Integer year;
        @NotNull @Min(1) @Max(12) private Integer month;
        @NotNull private Double baseSalary;
        private Double bonus = 0.0;
        private Double deductions = 0.0;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class Response {
        private Long id;
        private Long employeeId;
        private Integer year;
        private Integer month;
        private Double baseSalary;
        private Double bonus;
        private Double deductions;
        private Double netSalary;
        private PayrollStatus status;
        private LocalDate paymentDate;
        private LocalDateTime createdAt;
    }
}
