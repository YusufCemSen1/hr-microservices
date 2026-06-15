package com.hr.payroll.controller;

import com.hr.payroll.dto.PayrollDto;
import com.hr.payroll.service.PayrollService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payrolls")
@RequiredArgsConstructor
public class PayrollController {

    private final PayrollService payrollService;

    @PostMapping
    public ResponseEntity<PayrollDto.Response> createPayroll(@Valid @RequestBody PayrollDto.CreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(payrollService.createPayroll(request));
    }

    @GetMapping
    public ResponseEntity<List<PayrollDto.Response>> getAllPayrolls() {
        return ResponseEntity.ok(payrollService.getAllPayrolls());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PayrollDto.Response> getPayroll(@PathVariable Long id) {
        return ResponseEntity.ok(payrollService.getPayrollById(id));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<PayrollDto.Response>> getByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(payrollService.getPayrollsByEmployee(employeeId));
    }

    @GetMapping("/period")
    public ResponseEntity<List<PayrollDto.Response>> getByPeriod(@RequestParam Integer year,
                                                                   @RequestParam Integer month) {
        return ResponseEntity.ok(payrollService.getPayrollsByPeriod(year, month));
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<PayrollDto.Response> approve(@PathVariable Long id) {
        return ResponseEntity.ok(payrollService.approvePayroll(id));
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<PayrollDto.Response> markAsPaid(@PathVariable Long id) {
        return ResponseEntity.ok(payrollService.markAsPaid(id));
    }
}
