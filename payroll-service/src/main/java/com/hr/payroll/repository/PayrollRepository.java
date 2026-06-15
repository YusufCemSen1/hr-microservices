package com.hr.payroll.repository;

import com.hr.payroll.model.Payroll;
import com.hr.payroll.model.PayrollStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PayrollRepository extends JpaRepository<Payroll, Long> {
    List<Payroll> findByEmployeeId(Long employeeId);
    List<Payroll> findByYearAndMonth(Integer year, Integer month);
    Optional<Payroll> findByEmployeeIdAndYearAndMonth(Long employeeId, Integer year, Integer month);
    List<Payroll> findByStatus(PayrollStatus status);
}
