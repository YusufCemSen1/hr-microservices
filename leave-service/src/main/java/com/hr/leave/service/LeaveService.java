package com.hr.leave.service;

import com.hr.leave.dto.LeaveDto;
import com.hr.leave.exception.ResourceNotFoundException;
import com.hr.leave.model.LeaveRequest;
import com.hr.leave.model.LeaveStatus;
import com.hr.leave.repository.LeaveRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LeaveService {

    private final LeaveRepository leaveRepository;

    @Transactional
    public LeaveDto.Response createLeaveRequest(LeaveDto.CreateRequest request) {
        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new IllegalArgumentException("End date cannot be before start date");
        }

        LeaveRequest leave = LeaveRequest.builder()
                .employeeId(request.getEmployeeId())
                .leaveType(request.getLeaveType())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .reason(request.getReason())
                .status(LeaveStatus.PENDING)
                .build();

        return toResponse(leaveRepository.save(leave));
    }

    public List<LeaveDto.Response> getAllLeaveRequests() {
        return leaveRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public LeaveDto.Response getLeaveById(Long id) {
        return toResponse(findById(id));
    }

    public List<LeaveDto.Response> getLeavesByEmployee(Long employeeId) {
        return leaveRepository.findByEmployeeId(employeeId).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public List<LeaveDto.Response> getPendingLeaves() {
        return leaveRepository.findByStatus(LeaveStatus.PENDING).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public LeaveDto.Response processLeaveRequest(Long id, LeaveDto.ApprovalRequest request) {
        LeaveRequest leave = findById(id);

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new IllegalStateException("Leave request is already processed");
        }

        leave.setStatus(request.getStatus());
        leave.setApprovedBy(request.getApprovedBy());
        if (request.getRejectionReason() != null) {
            leave.setRejectionReason(request.getRejectionReason());
        }

        return toResponse(leaveRepository.save(leave));
    }

    private LeaveRequest findById(Long id) {
        return leaveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Leave request not found with id: " + id));
    }

    private LeaveDto.Response toResponse(LeaveRequest l) {
        long days = ChronoUnit.DAYS.between(l.getStartDate(), l.getEndDate()) + 1;
        return LeaveDto.Response.builder()
                .id(l.getId())
                .employeeId(l.getEmployeeId())
                .leaveType(l.getLeaveType())
                .startDate(l.getStartDate())
                .endDate(l.getEndDate())
                .totalDays(days)
                .reason(l.getReason())
                .status(l.getStatus())
                .approvedBy(l.getApprovedBy())
                .rejectionReason(l.getRejectionReason())
                .createdAt(l.getCreatedAt())
                .build();
    }
}
