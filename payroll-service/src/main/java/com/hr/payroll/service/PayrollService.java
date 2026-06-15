package com.hr.payroll.service;

import com.hr.payroll.dto.PayrollDto;
import com.hr.payroll.exception.ResourceNotFoundException;
import com.hr.payroll.model.Payroll;
import com.hr.payroll.model.PayrollStatus;
import com.hr.payroll.repository.PayrollRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PayrollService {

    private final PayrollRepository payrollRepository;

    @Transactional
    public PayrollDto.Response createPayroll(PayrollDto.CreateRequest request) {
        payrollRepository.findByEmployeeIdAndYearAndMonth(
                request.getEmployeeId(), request.getYear(), request.getMonth())
                .ifPresent(p -> { throw new IllegalArgumentException(
                        "Payroll already exists for employee " + request.getEmployeeId() +
                        " for " + request.getYear() + "/" + request.getMonth()); });

        double net = request.getBaseSalary() + request.getBonus() - request.getDeductions();

        Payroll payroll = Payroll.builder()
                .employeeId(request.getEmployeeId())
                .year(request.getYear())
                .month(request.getMonth())
                .baseSalary(request.getBaseSalary())
                .bonus(request.getBonus())
                .deductions(request.getDeductions())
                .netSalary(net)
                .status(PayrollStatus.DRAFT)
                .build();

        return toResponse(payrollRepository.save(payroll));
    }

    public List<PayrollDto.Response> getAllPayrolls() {
        return payrollRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public PayrollDto.Response getPayrollById(Long id) {
        return toResponse(findById(id));
    }

    public List<PayrollDto.Response> getPayrollsByEmployee(Long employeeId) {
        return payrollRepository.findByEmployeeId(employeeId).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public List<PayrollDto.Response> getPayrollsByPeriod(Integer year, Integer month) {
        return payrollRepository.findByYearAndMonth(year, month).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public PayrollDto.Response approvePayroll(Long id) {
        Payroll payroll = findById(id);
        if (payroll.getStatus() != PayrollStatus.DRAFT) {
            throw new IllegalStateException("Only DRAFT payrolls can be approved");
        }
        payroll.setStatus(PayrollStatus.APPROVED);
        return toResponse(payrollRepository.save(payroll));
    }

    @Transactional
    public PayrollDto.Response markAsPaid(Long id) {
        Payroll payroll = findById(id);
        if (payroll.getStatus() != PayrollStatus.APPROVED) {
            throw new IllegalStateException("Only APPROVED payrolls can be marked as paid");
        }
        payroll.setStatus(PayrollStatus.PAID);
        payroll.setPaymentDate(LocalDate.now());
        return toResponse(payrollRepository.save(payroll));
    }

    private Payroll findById(Long id) {
        return payrollRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payroll not found with id: " + id));
    }

    private PayrollDto.Response toResponse(Payroll p) {
        return PayrollDto.Response.builder()
                .id(p.getId())
                .employeeId(p.getEmployeeId())
                .year(p.getYear())
                .month(p.getMonth())
                .baseSalary(p.getBaseSalary())
                .bonus(p.getBonus())
                .deductions(p.getDeductions())
                .netSalary(p.getNetSalary())
                .status(p.getStatus())
                .paymentDate(p.getPaymentDate())
                .createdAt(p.getCreatedAt())
                .build();
    }
}
